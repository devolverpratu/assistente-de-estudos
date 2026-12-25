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

  async function simularAluno(materia, ano, totalQuestoes) {
    await page.selectOption('#seletor-materia', materia);
    await page.selectOption('#ano-aluno', ano);
    await page.fill('#pin-aluno', '1234');
    await page.click('#btn-iniciar');

    for (let i = 0; i < totalQuestoes; i++) {
      await page.check('input[name="alternativa-atual"][value="A"]');
      if (i === 1) {
        // Testa botão Voltar e Próxima
        await page.click('#btn-voltar');
        await page.click('#btn-proxima');
      }
      await page.click('#btn-proxima');
    }

    // Se cair na tela extra (por causa do embaralhamento, pode acertar 3 de 4), responde as extras
    if (await page.isVisible('#tela-extra')) {
      const boxes = await page.$$('.questao-extra-box');
      for (const box of boxes) {
        const radio = await box.$('input[type="radio"][value="A"]');
        if (radio) await radio.check();
      }
      await page.click('#btn-concluir-extra');
    }

    const relatorioVisivel = await page.isVisible('#tela-relatorio');
    assert.strictEqual(relatorioVisivel, true, `Relatório deve aparecer para ${materia}`);

    await page.click('#btn-nova-prova');
    const inicioVisivel = await page.isVisible('#tela-inicio');
    assert.strictEqual(inicioVisivel, true, `Deve voltar para tela inicial após ${materia}`);
  }

  // Simula um aluno fazendo as 3 matérias completas
  await simularAluno('matematica', '8º ano', 40);
  await simularAluno('portugues', '7º ano', 20);
  await simularAluno('historia', '6º ano', 20);

  assert.strictEqual(errosConsole.length, 0, 'Não deve haver erros de JavaScript: ' + errosConsole.join('; '));

  await browser.close();
  console.log('Bot aluno testou todas as matérias e funções com sucesso!');
})();
