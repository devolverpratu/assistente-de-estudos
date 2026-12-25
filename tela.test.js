const assert = require('assert');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const errosConsole = [];
  page.on('pageerror', (err) => errosConsole.push(err.message));

  const fileUrl = 'file://' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
  await page.goto(fileUrl);

  // 1. Preencher código inventado do aluno
  await page.fill('#codigo-aluno', 'A-001');

  // 2. Responder todas as questões principais (habilidades 1 a 10)
  // Marca a alternativa A em todas para ir direto ao relatório (sem cair na tela extra)
  for (const hab of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    for (const q of [1, 2, 3, 4]) {
      await page.check(`input[name="resp-h${hab}-q${q}"][value="A"]`);
    }
  }

  // 3. Finalizar e ver relatório
  await page.click('#btn-finalizar');

  const relatorioVisivel = await page.isVisible('#tela-relatorio');
  assert.strictEqual(relatorioVisivel, true, 'A tela de relatório deve ficar visível após finalizar a prova');

  // 4. Começar nova avaliação
  await page.click('#btn-nova-prova');

  const provaVisivel = await page.isVisible('#tela-prova');
  const relatorioEscondido = await page.isHidden('#tela-relatorio');
  assert.strictEqual(provaVisivel, true, 'A tela da prova deve ficar visível ao começar nova avaliação');
  assert.strictEqual(relatorioEscondido, true, 'A tela de relatório deve ficar escondida ao começar nova avaliação');

  assert.strictEqual(errosConsole.length, 0, 'Não deve haver erros de JavaScript na página: ' + errosConsole.join('; '));

  await browser.close();
  console.log('Teste de tela passou com sucesso!');
})();
