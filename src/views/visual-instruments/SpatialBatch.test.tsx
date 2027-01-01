import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ElectrostaticSpatialView } from './ElectrostaticSpatialView';
import { VectorSpatialView } from './VectorSpatialView';

describe('vistas espaciais de eletrostática e vetores',()=>{
  it('campo novo reinicia percurso e conserva câmera',()=>{
    const {rerender}=render(<ElectrostaticSpatialView id="charge-dynamics" value={4}/>);
    fireEvent.change(screen.getByRole('slider',{name:'Tempo de aceleração (0 a 1 s)'}),{target:{value:'1'}});
    expect(screen.getByRole('status',{name:'Leitura do modelo espacial'})).toHaveTextContent('x − x₀ = 2.00 m');
    fireEvent.keyDown(screen.getByRole('img'),{key:'ArrowRight'});rerender(<ElectrostaticSpatialView id="charge-dynamics" value={0}/>);
    expect(screen.getByRole('img')).toHaveAttribute('data-view-yaw','30');expect(screen.getByRole('status',{name:'Leitura do modelo espacial'})).toHaveTextContent('t = 0.00 s');
  });
  it('rio muda percurso sem criar componente fora do plano',()=>{
    const {rerender}=render(<VectorSpatialView id="composicao" value={3}/>);
    fireEvent.change(screen.getByRole('slider',{name:'Tempo do percurso (0 a 1 s)'}),{target:{value:'1'}});
    expect(screen.getByRole('status',{name:'Leitura do modelo espacial'})).toHaveTextContent('(3.00, 4.00, 0) m');
    rerender(<VectorSpatialView id="composicao" value={0}/>);expect(screen.getByRole('status',{name:'Leitura do modelo espacial'})).toHaveTextContent('(0, 4, 0)');
  });
});
