// Uma foto de frente por planta: cor iluminada por cima e normal, em fundo vazio.
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const [pasta, saida] = process.argv.slice(2).map(p => path.resolve(p)), tres = path.resolve(__dirname, '../../node_modules/three');
const LISTA = (process.env.SO || 'island_tree_01 island_tree_02 jacaranda_tree tree_small_02 fir_sapling_medium searsia_lucida searsia_burchellii shrub_02 shrub_03 fern_02 grass_medium_01 grass_medium_02 anthurium_botany_01 quiver_tree_01').split(' ');
const pagina = `<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/":"/three/"}}</script><script type="module">
import * as THREE from 'three'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
const r = new THREE.WebGLRenderer({ alpha: true, preserveDrawingBuffer: true, antialias: true }); r.setClearColor(0, 0); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; document.body.append(r.domElement);
window.fotografar = async (nome, L) => {
  const g = await new GLTFLoader().loadAsync('/mod/' + nome + '/m.gltf'), fotos = [];
  for (const alvo of [...g.scene.children]) {
    const cena = new THREE.Scene(); alvo.position.set(0, 0, 0); cena.add(alvo); cena.updateMatrixWorld(true);
    const cx = new THREE.Box3().setFromObject(alvo), t = cx.getSize(new THREE.Vector3()), c = cx.getCenter(new THREE.Vector3()), lado = Math.max(t.x, t.y), W = Math.max(8, Math.round(L * t.x / lado)), H = Math.max(8, Math.round(L * t.y / lado));
    r.setPixelRatio(1); r.setSize(W, H, false); const cam = new THREE.OrthographicCamera(-t.x / 2, t.x / 2, t.y / 2, -t.y / 2, .01, t.z * 2 + 10); cam.position.set(c.x, c.y, cx.max.z + 1); cam.lookAt(c.x, c.y, c.z);
    const sol = new THREE.DirectionalLight('#fff', 2.1); sol.position.set(c.x - lado * .5, c.y + lado * 1.6, c.z + lado * .9); sol.target.position.copy(c); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.002; const s = lado * .85; Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: .01, far: lado * 5 });
    cena.add(new THREE.HemisphereLight('#fff', '#6a6a60', 2.1), sol, sol.target);
    const mats = [];
    alvo.traverse(o => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = true; const m = o.material; m.transparent = false; m.depthWrite = true; m.alphaTest = m.map && /leaf|leaves|twig|grass|shrub|fern|anth|weed/.test(m.name) ? .4 : 0; m.side = THREE.DoubleSide; m.metalness = 0; m.roughness = 1; mats.push([o, m, new THREE.MeshNormalMaterial({ side: THREE.DoubleSide })]); if (m.alphaTest) { const n = mats.at(-1)[2]; n.onBeforeCompile = z => { z.uniforms.mm = { value: m.map }; z.uniforms.mt = { value: m.map.matrix }; z.vertexShader = 'varying vec2 vq; uniform mat3 mt;' + z.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\\nvq = (mt * vec3(uv, 1.)).xy;'); z.fragmentShader = 'uniform sampler2D mm; varying vec2 vq;' + z.fragmentShader.replace('void main() {', 'void main() { if (texture2D(mm, vq).a < .4) discard;'); }; m.map.updateMatrix(); } });
    r.render(cena, cam); const cor = r.domElement.toDataURL('image/png'); for (const [o, , n] of mats) o.material = n; r.render(cena, cam); const relevo = r.domElement.toDataURL('image/png');
    fotos.push({ nome: alvo.name.replace(/_LOD0/, ''), w: W, h: H, tam: [t.x, t.y], cor, relevo }); cena.remove(alvo); for (const [o] of mats) o.geometry.dispose();
  }
  return fotos;
}; window.pronto = true;</script>`;
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { s.setHeader('content-type', 'text/html'); return s.end(pagina); } const f = u.startsWith('/three/') ? tres + u.slice(6) : u.startsWith('/mod/') ? pasta + u.slice(4) : ''; if (!f || f.includes('..') || !fs.existsSync(f)) { s.statusCode = 404; return s.end(); } if (f.endsWith('.js')) s.setHeader('content-type', 'text/javascript'); fs.createReadStream(f).pipe(s); }).listen(0, async () => {
  fs.mkdirSync(saida, { recursive: true }); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all([0, 1, 2, 3].map(async k => { for (let i = k; i < LISTA.length; i += 4) { const nome = LISTA[i], p = await b.newPage(); p.on('pageerror', e => console.log(nome, e.message)); try { await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.pronto'); const t = Date.now(), fs_ = await p.evaluate(([n, l]) => window.fotografar(n, l), [nome, 1024]); for (const f of fs_) { for (const q of ['cor', 'relevo']) fs.writeFileSync(`${saida}/${f.nome}.${q}.png`, Buffer.from(f[q].split(',')[1], 'base64')); fs.writeFileSync(`${saida}/${f.nome}.json`, JSON.stringify({ w: f.w, h: f.h, tam: f.tam })); } console.log(nome, fs_.length, Date.now() - t, 'ms'); } catch (e) { console.log(nome, 'falhou', e.message.slice(0, 200)); } await p.close(); } }));
  await b.close(); srv.close();
});
