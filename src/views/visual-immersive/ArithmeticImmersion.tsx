import ComparisonImmersion from './ComparisonImmersion';
import { ARITHMETIC_SCENES, type ArithmeticKey } from './arithmeticChapters';
import { paintArithmetic } from './arithmeticDrawing';

export default function ArithmeticImmersion({ kind }: { kind: ArithmeticKey }) {
  return <ComparisonImmersion
    chapter={ARITHMETIC_SCENES[kind]}
    draw={(frame, model, shell, hotspot) => paintArithmetic(frame, kind, model, shell, hotspot)}
    indicator="Matemática"
    materia="matematica"
    object="modelo"
    footNote="Representação esquemática"
  />;
}
