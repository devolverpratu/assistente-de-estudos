const assert = require('assert');
const {
  avaliarHabilidade,
  sugerirEstudo,
  criarRegistroResposta
} = require('./regras.js');

// 1. Testes da regra de resultado (4 questões principais)
assert.deepStrictEqual(
  avaliarHabilidade(4),
  { resultado: 'consolidada', precisaExtra: false },
  '4 acertos deve dar consolidada e não pedir extra'
);

assert.deepStrictEqual(
  avaliarHabilidade(3),
  { resultado: 'inconclusiva', precisaExtra: true },
  '3 acertos deve dar inconclusiva e pedir extra'
);

for (const acertos of [0, 1, 2]) {
  assert.deepStrictEqual(
    avaliarHabilidade(acertos),
    { resultado: 'precisa de reforço', precisaExtra: false },
    `${acertos} acertos deve dar precisa de reforço e não pedir extra`
  );
}

// 2. Testes da sugestão de estudo (pré-requisitos)
assert.ok(
  sugerirEstudo('precisa de reforço', 'precisa de reforço').includes('Habilidade 1'),
  'Se as duas precisarem de reforço, deve sugerir começar pela Habilidade 1'
);

assert.ok(
  sugerirEstudo('precisa de reforço', 'consolidada').includes('Habilidade 1'),
  'Se só a 1 precisar de reforço, deve sugerir a Habilidade 1'
);

assert.ok(
  sugerirEstudo('consolidada', 'precisa de reforço').includes('Habilidade 2'),
  'Se só a 2 precisar de reforço, deve sugerir a Habilidade 2'
);

assert.ok(
  sugerirEstudo('inconclusiva', 'consolidada').includes('extra'),
  'Se houver inconclusiva, deve orientar avaliar a questão extra'
);

assert.ok(
  sugerirEstudo('consolidada', 'consolidada').includes('consolidadas'),
  'Se as duas estiverem consolidadas, deve informar que pode avançar'
);

// 3. Teste do formato de registro de resposta
const registro = criarRegistroResposta({
  codigoAluno: 'A-001',
  data: '2026-12-24',
  habilidade: 1,
  numeroQuestao: 1,
  alternativaMarcada: 'C',
  acertou: true
});

assert.deepStrictEqual(registro, {
  codigoAluno: 'A-001',
  data: '2026-12-24',
  habilidade: 1,
  numeroQuestao: 1,
  alternativaMarcada: 'C',
  acertou: true
});

console.log('Todos os 11 testes passaram com sucesso!');
