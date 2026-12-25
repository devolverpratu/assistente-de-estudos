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

  // 1. Preencher código inventado do aluno e iniciar
  await page.fill('#codigo-aluno', 'A-001');
  await page.click('#btn-iniciar');

  // 2. Responder todas as 40 questões principais (10 habilidades x 4 questões)
  // Marca a alternativa A em cada tela e avança
  for (let i = 0; i < 40; i++) {
    await page.check('input[name="alternativa-atual"][value="A"]');
    await page.click('#btn-proxima');
  }

  // 3. Conferir que o relatório ficou visível
  const relatorioVisivel = await page.isVisible('#tela-relatorio');
  assert.strictEqual(relatorioVisivel, true, 'A tela de relatório deve ficar visível após finalizar a prova');

  // 4. Começar nova avaliação
  await page.click('#btn-nova-prova');

  const inicioVisivel = await page.isVisible('#tela-inicio');
  const relatorioEscondido = await page.isHidden('#tela-relatorio');
  assert.strictEqual(inicioVisivel, true, 'A tela inicial deve ficar visível ao começar nova avaliação');
  assert.strictEqual(relatorioEscondido, true, 'A tela de relatório deve ficar escondida ao começar nova avaliação');

  assert.strictEqual(errosConsole.length, 0, 'Não deve haver erros de JavaScript na página: ' + errosConsole.join('; '));

  await browser.close();
  console.log('Teste de tela passou com sucesso!');
})();
