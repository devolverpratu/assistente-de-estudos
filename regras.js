(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RegrasDiagnostico = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  /**
   * Avalia o resultado de uma habilidade com base nas 4 questões principais.
   * Regra:
   * - 4 acertos = "consolidada"
   * - 3 acertos = "inconclusiva" (mostrar questão extra)
   * - 0 a 2 acertos = "precisa de reforço"
   *
   * @param {number} acertosPrincipais Quantidade de acertos nas 4 questões principais (0 a 4).
   * @returns {{ resultado: string, precisaExtra: boolean }}
   */
  function avaliarHabilidade(acertosPrincipais) {
    if (acertosPrincipais === 4) {
      return { resultado: 'consolidada', precisaExtra: false };
    }
    if (acertosPrincipais === 3) {
      return { resultado: 'inconclusiva', precisaExtra: true };
    }
    return { resultado: 'precisa de reforço', precisaExtra: false };
  }

  /**
   * Sugere o que estudar primeiro com base nos resultados das habilidades 1 e 2.
   * Regra:
   * - Se as duas habilidades precisarem de reforço (ou não estiverem consolidadas),
   *   sugerir começar pela habilidade 1 (pré-requisito da 2).
   *
   * @param {string} resultadoHab1 Resultado da habilidade 1.
   * @param {string} resultadoHab2 Resultado da habilidade 2.
   * @returns {string}
   */
  function sugerirEstudo(resultadoHab1, resultadoHab2) {
    const hab1Precisa = resultadoHab1 === 'precisa de reforço';
    const hab2Precisa = resultadoHab2 === 'precisa de reforço';

    if (hab1Precisa && hab2Precisa) {
      return 'Começar pela Habilidade 1 (Quatro operações com números naturais), pois ela é pré-requisito da Habilidade 2.';
    }
    if (hab1Precisa) {
      return 'Começar pela Habilidade 1 (Quatro operações com números naturais).';
    }
    if (hab2Precisa) {
      return 'Estudar a Habilidade 2 (Comparar e reconhecer frações equivalentes).';
    }
    if (resultadoHab1 === 'inconclusiva' || resultadoHab2 === 'inconclusiva') {
      return 'Avaliar a questão extra das habilidades inconclusivas antes de definir o reforço.';
    }
    return 'As duas habilidades estão consolidadas. Pode avançar para os próximos conteúdos.';
  }

  /**
   * Cria um registro estruturado de resposta para futuro armazenamento.
   *
   * @param {{ codigoAluno: string, data: string, habilidade: number, numeroQuestao: number, alternativaMarcada: string, acertou: boolean }} dados
   */
  function criarRegistroResposta(dados) {
    return {
      codigoAluno: dados.codigoAluno,
      data: dados.data,
      habilidade: dados.habilidade,
      numeroQuestao: dados.numeroQuestao,
      alternativaMarcada: dados.alternativaMarcada,
      acertou: Boolean(dados.acertou)
    };
  }

  return {
    avaliarHabilidade,
    sugerirEstudo,
    criarRegistroResposta
  };
}));
