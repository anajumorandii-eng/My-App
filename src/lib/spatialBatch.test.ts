import test from 'node:test';
import assert from 'node:assert/strict';
import { electrostaticSpatial, radialDirections } from './electrostaticSpatial';
import { vectorSpatial } from './vectorSpatial';

test('lei inversa quadrática, potencial inverso e aceleração são coerentes com o instrumento',()=>{
  assert.equal(electrostaticSpatial('coulomb',2).magnitude/electrostaticSpatial('coulomb',4).magnitude,4);
  assert.equal(electrostaticSpatial('potential',2).magnitude/electrostaticSpatial('potential',4).magnitude,2);
  assert.equal(electrostaticSpatial('uniform-field',3).deltaV,-12);
  assert.equal(electrostaticSpatial('charge-dynamics',4,1).distance,2);
  assert.equal(electrostaticSpatial('charge-dynamics',0,1).distance,0);
  for(const d of radialDirections())assert.ok(Math.abs(Math.hypot(...d)-1)<1e-10);
});
test('vetores preservam composição, módulo, sinais e plano físico',()=>{
  const m=vectorSpatial('vetores',-4);assert.deepEqual(m.resultant,[-4,3,0]);assert.equal(m.magnitude,5);
  const boat=vectorSpatial('composicao',3,.5);assert.deepEqual(boat.position,[1.5,2,0]);assert.equal(boat.magnitude,5);
  assert.deepEqual(vectorSpatial('velocidade',-3).resultant,[4,-3,0]);
});
