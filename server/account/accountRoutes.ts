import { createHash } from 'node:crypto';
import { Router, type RequestHandler } from 'express';
import type { Firestore } from 'firebase-admin/firestore';
import type { Auth } from 'firebase-admin/auth';
import type { Bucket } from '@google-cloud/storage';

/**
 * A App Store exige que a conta possa ser excluída dentro do app (diretriz
 * 5.1.1(v)), e a LGPD dá à titular o direito de apagar os próprios dados.
 * Desconectar o Google não bastava: o progresso em users/{uid} continuava.
 *
 * Cada passo é uma função separada para o teste provar a ordem: a conta de
 * login sai por último. Se ela saísse primeiro e um passo de dados falhasse,
 * sobrariam dados que nenhuma sessão consegue mais pedir para apagar.
 */
export interface AccountDeletionSteps {
  revokeGoogle(uid: string): Promise<void>;
  deleteFirestore(uid: string): Promise<void>;
  deleteFiles(uid: string): Promise<void>;
  deleteAuthUser(uid: string): Promise<void>;
}

export function createAccountRouter(steps: AccountDeletionSteps, requireAuth: RequestHandler): Router {
  const router = Router();
  router.delete('/', requireAuth, async (req, res) => {
    // Exclusão não se desfaz: o corpo precisa dizer isso explicitamente, para
    // que um DELETE disparado por engano (ou por um cliente antigo) não apague.
    if (req.body?.confirm !== 'EXCLUIR') {
      return res.status(400).json({ error: 'Confirmação ausente.', code: 'CONFIRMATION_REQUIRED' });
    }
    const uid = res.locals.userId as string;
    try {
      // Revogar no Google é desejável, mas não pode impedir a exclusão: a
      // concessão é apagada junto com os dados no passo seguinte.
      await steps.revokeGoogle(uid).catch((error) => console.error('account_delete_revoke_failed', error));
      await steps.deleteFirestore(uid);
      await steps.deleteFiles(uid);
      await steps.deleteAuthUser(uid);
      console.log(JSON.stringify({ event: 'account_deleted' }));
      res.status(204).end();
    } catch (error) {
      console.error('account_delete_failed', error);
      res.status(500).json({ error: 'Não foi possível excluir a conta agora. Nada foi apagado da conta de login; tente de novo.', code: 'ACCOUNT_DELETE_FAILED' });
    }
  });
  return router;
}

/** Mesmo hash de dono que server/http/studyPdfStorage.ts usa no caminho. */
export function studyPdfPrefix(uid: string): string {
  return `study-pdfs/${createHash('sha256').update(uid).digest('hex')}/`;
}

export function firebaseAccountDeletionSteps(deps: {
  db: Firestore;
  auth: Auth;
  bucket: () => Bucket;
  revokeGoogle: (uid: string) => Promise<void>;
}): AccountDeletionSteps {
  return {
    revokeGoogle: deps.revokeGoogle,
    async deleteFirestore(uid) {
      // recursiveDelete apaga também as subcoleções (users/{uid}/data/...),
      // que um delete() simples deixaria órfãs.
      await deps.db.recursiveDelete(deps.db.collection('users').doc(uid));
      await deps.db.recursiveDelete(deps.db.collection('aiEvaluationUsers').doc(uid));
      await deps.db.collection('googleOAuthGrants').doc(uid).delete();
    },
    async deleteFiles(uid) {
      await deps.bucket().deleteFiles({ prefix: studyPdfPrefix(uid) });
    },
    async deleteAuthUser(uid) {
      try {
        await deps.auth.deleteUser(uid);
      } catch (error) {
        // Repetir o pedido depois de uma falha no meio não pode virar erro.
        if ((error as { code?: string }).code !== 'auth/user-not-found') throw error;
      }
    },
  };
}
