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

  const HABILIDADES = [
    {
      numero: 1,
      nome: 'Habilidade 1: Quatro operações com números naturais e problemas',
      questoes: [
        {
          numero: 1,
          enunciado: 'Quanto é 1.005 − 378?',
          alternativas: { A: '1.373', B: '737', C: '627', D: '727', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 2,
          enunciado: 'Quanto é 24 × 15?',
          alternativas: { A: '360', B: '144', C: '220', D: '39', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 3,
          enunciado: '158 alunos vão a um passeio em vans de 12 lugares. Quantas vans são necessárias, no mínimo?',
          alternativas: { A: '13', B: '14', C: '170', D: '12', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 4,
          enunciado: 'Quanto é 587 + 946?',
          alternativas: { A: '1.423', B: '1.533', C: '1.433', D: '1.523', E: 'Não sei' },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Quanto é 144 ÷ 6?',
        alternativas: { A: '24', B: '26', C: '138', D: '864', E: 'Não sei' },
        gabarito: 'A'
      }
    },
    {
      numero: 2,
      nome: 'Habilidade 2: Comparar e reconhecer frações equivalentes',
      questoes: [
        {
          numero: 1,
          enunciado: 'Qual fração é equivalente a 2/3?',
          alternativas: { A: '3/4', B: '4/6', C: '2/6', D: '6/6', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Maria comeu 3/4 de uma pizza e João comeu 5/8 de outra, do mesmo tamanho. Quem comeu mais?',
          alternativas: {
            A: 'João',
            B: 'Maria',
            C: 'Comeram a mesma quantidade',
            D: 'Não dá para comparar, porque os números de baixo são diferentes',
            E: 'Não sei'
          },
          gabarito: 'B'
        },
        {
          numero: 3,
          enunciado: 'Complete: 3/4 = ?/20.',
          alternativas: { A: '15', B: '19', C: '3', D: '12', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 4,
          enunciado: 'Qual é a forma mais simples de 12/18?',
          alternativas: { A: '6/9', B: '2/3', C: '2/8', D: '4/6', E: 'Não sei' },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Qual opção mostra as frações da menor para a maior?',
        alternativas: {
          A: '1/2, 2/5, 7/10',
          B: '2/5, 1/2, 7/10',
          C: '7/10, 2/5, 1/2',
          D: '7/10, 1/2, 2/5',
          E: 'Não sei'
        },
        gabarito: 'B'
      }
    },
    {
      numero: 3,
      nome: 'Habilidade 3: Operar com números decimais',
      questoes: [
        {
          numero: 1,
          enunciado: '4,5 + 2,38?',
          alternativas: { A: '2,83', B: '6,88', C: '6,43', D: '68,8', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Qual é o maior?',
          alternativas: { A: '0,125', B: '0,75', C: '0,8', D: '0,09', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 3,
          enunciado: 'Ana comprou 3 cadernos de R$ 4,75 e pagou com R$ 20,00. Troco?',
          alternativas: { A: 'R$ 5,75', B: 'R$ 15,25', C: 'R$ 14,25', D: 'R$ 6,75', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 4,
          enunciado: 'Pedro disse que 2,5 × 0,4 = 10. O correto?',
          alternativas: { A: 'Pedro acertou', B: 'É 1', C: 'É 0,1', D: 'É 2,9', E: 'Não sei' },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Fita de 6 m em pedaços de 0,5 m. Quantos?',
        alternativas: { A: '3', B: '12', C: '1,2', D: '5,5', E: 'Não sei' },
        gabarito: 'B'
      }
    },
    {
      numero: 4,
      nome: 'Habilidade 4: Somar e subtrair frações com denominadores diferentes',
      questoes: [
        {
          numero: 1,
          enunciado: 'Quanto é 1/2 + 1/4?',
          alternativas: { A: '2/6', B: '3/4', C: '2/4', D: '1/6', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'João bebeu 2/3 de uma garrafa de suco pela manhã e 1/6 à tarde. Que fração da garrafa ele bebeu ao todo?',
          alternativas: { A: '3/9', B: '3/6', C: '5/6', D: '1/2', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 3,
          enunciado: 'Quanto é 3/4 − 1/8?',
          alternativas: { A: '2/4', B: '5/8', C: '2/8', D: '1/2', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 4,
          enunciado: 'Maria fez a conta 2/5 + 1/3 = 3/8. O que está correto dizer?',
          alternativas: {
            A: 'Maria acertou a conta',
            B: 'O resultado correto é 11/15',
            C: 'O resultado correto é 3/15',
            D: 'O resultado correto é 2/15',
            E: 'Não sei'
          },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'De um bolo inteiro, Ana comeu 1/2 e Pedro comeu 1/3. Que fração do bolo sobrou?',
        alternativas: { A: '5/6', B: '1/6', C: '2/5', D: '1/5', E: 'Não sei' },
        gabarito: 'B'
      }
    },
    {
      numero: 5,
      nome: 'Habilidade 5: Porcentagens, aumentos e descontos',
      questoes: [
        {
          numero: 1,
          enunciado: 'Quanto é 25% de 200?',
          alternativas: { A: '25', B: '50', C: '80', D: '175', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Uma mochila custava R$ 120,00 e teve um desconto de 10%. Qual é o novo preço?',
          alternativas: { A: 'R$ 12,00', B: 'R$ 110,00', C: 'R$ 108,00', D: 'R$ 132,00', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 3,
          enunciado: 'O salário de Carlos era R$ 1.000,00 e aumentou 20%. Quanto ele passou a receber?',
          alternativas: { A: 'R$ 1.200,00', B: 'R$ 200,00', C: 'R$ 1.020,00', D: 'R$ 800,00', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 4,
          enunciado: 'Em uma turma de 40 alunos, 50% gostam de futebol. Ana disse que isso equivale a 10 alunos. O que está correto dizer?',
          alternativas: {
            A: 'Ana acertou',
            B: 'O correto é 20 alunos',
            C: 'O correto é 5 alunos',
            D: 'O correto é 30 alunos',
            E: 'Não sei'
          },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'De um total de 80 páginas de um livro, Lucas já leu 3/4. Que porcentagem do livro ele já leu?',
        alternativas: { A: '25%', B: '34%', C: '75%', D: '60%', E: 'Não sei' },
        gabarito: 'C'
      }
    },
    {
      numero: 6,
      nome: 'Habilidade 6: Operações com números inteiros',
      questoes: [
        {
          numero: 1,
          enunciado: 'Quanto é −8 + 5?',
          alternativas: { A: '−13', B: '−3', C: '3', D: '13', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'A temperatura em uma cidade era de −4 °C pela manhã e subiu 7 °C à tarde. Qual foi a temperatura à tarde?',
          alternativas: { A: '−11 °C', B: '11 °C', C: '3 °C', D: '−3 °C', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 3,
          enunciado: 'Quanto é (−4) × (−6)?',
          alternativas: { A: '−24', B: '24', C: '−10', D: '10', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 4,
          enunciado: 'Pedro calculou 10 − (−3) = 7. O que está correto dizer?',
          alternativas: {
            A: 'Pedro acertou',
            B: 'O resultado correto é 13',
            C: 'O resultado correto é −7',
            D: 'O resultado correto é −13',
            E: 'Não sei'
          },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Uma conta bancária tinha saldo de −R$ 50,00 e recebeu um depósito de R$ 30,00. Qual é o novo saldo?',
        alternativas: { A: '−R$ 80,00', B: 'R$ 20,00', C: '−R$ 20,00', D: 'R$ 80,00', E: 'Não sei' },
        gabarito: 'C'
      }
    },
    {
      numero: 7,
      nome: 'Habilidade 7: Problemas de proporcionalidade',
      questoes: [
        {
          numero: 1,
          enunciado: 'Se 3 cadernos custam R$ 24,00, quanto custarão 5 cadernos iguais a esses?',
          alternativas: { A: 'R$ 26,00', B: 'R$ 40,00', C: 'R$ 32,00', D: 'R$ 120,00', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Para fazer um bolo que serve 6 pessoas, Ana usa 2 xícaras de farinha. Quantas xícaras de farinha ela precisará para fazer um bolo para 15 pessoas?',
          alternativas: { A: '5 xícaras', B: '11 xícaras', C: '4 xícaras', D: '3 xícaras', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 3,
          enunciado: 'Um carro a 60 km/h faz uma viagem em 4 horas. Lucas disse que, se o carro dobrar a velocidade para 120 km/h, a viagem levará 8 horas. O que está correto dizer?',
          alternativas: {
            A: 'Lucas acertou',
            B: 'O correto é 2 horas',
            C: 'O correto é 6 horas',
            D: 'O correto é 1 hora',
            E: 'Não sei'
          },
          gabarito: 'B'
        },
        {
          numero: 4,
          enunciado: 'Em uma loja, 4 pacotes de biscoito custam R$ 12,00. Em outra loja, 6 pacotes do mesmo biscoito custam R$ 15,00. Qual opção tem o menor preço por pacote?',
          alternativas: {
            A: 'A primeira loja (R$ 3,00)',
            B: 'Mesmo preço',
            C: 'A segunda loja (R$ 2,50)',
            D: 'A segunda loja (R$ 3,00)',
            E: 'Não sei'
          },
          gabarito: 'C'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Duas torneiras iguais enchem um tanque em 6 horas. Se ligarmos 3 torneiras iguais a essas, em quanto tempo o tanque ficará cheio?',
        alternativas: { A: '9 horas', B: '4 horas', C: '3 horas', D: '7 horas', E: 'Não sei' },
        gabarito: 'B'
      }
    },
    {
      numero: 8,
      nome: 'Habilidade 8: Expressões algébricas e equações do 1º grau',
      questoes: [
        {
          numero: 1,
          enunciado: 'Se x = 4, qual é o valor de 3x + 5?',
          alternativas: { A: '12', B: '17', C: '39', D: '27', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Qual é o valor de x na equação 2x + 6 = 14?',
          alternativas: { A: '10', B: '20', C: '4', D: '8', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 3,
          enunciado: 'Pensei em um número, multipliquei por 3 e somei 2, obtendo 20. Em que número pensei?',
          alternativas: { A: '6', B: '22', C: '15', D: '54', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 4,
          enunciado: 'Ana resolveu a equação x − 5 = 12 e encontrou x = 7. O que está correto dizer?',
          alternativas: {
            A: 'Ana acertou',
            B: 'O correto é x = 17',
            C: 'O correto é x = −7',
            D: 'O correto é x = 60',
            E: 'Não sei'
          },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Um retângulo tem comprimento x + 3 e largura x. Se x = 5, qual é o perímetro (soma de todos os lados) desse retângulo?',
        alternativas: { A: '13', B: '40', C: '26', D: '16', E: 'Não sei' },
        gabarito: 'C'
      }
    },
    {
      numero: 9,
      nome: 'Habilidade 9: Perímetro e área de figuras planas',
      questoes: [
        {
          numero: 1,
          enunciado: 'Um terreno retangular mede 12 m de comprimento por 8 m de largura. Quantos metros de cerca são necessários para dar uma volta completa nele?',
          alternativas: { A: '20 m', B: '40 m', C: '96 m', D: '48 m', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Qual é a área de uma sala retangular de 6 m por 4,5 m?',
          alternativas: { A: '27 m²', B: '21 m²', C: '10,5 m²', D: '24,5 m²', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 3,
          enunciado: 'Um triângulo tem base 10 cm e altura 6 cm. Qual é a sua área?',
          alternativas: { A: '60 cm²', B: '16 cm²', C: '30 cm²', D: '32 cm²', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 4,
          enunciado: 'Pedro disse que um quadrado de lado 5 cm tem perímetro 25 cm e área 20 cm². O que está correto dizer?',
          alternativas: {
            A: 'Pedro acertou',
            B: 'Ele trocou: o perímetro é 20 cm e a área é 25 cm²',
            C: 'Os dois valem 20',
            D: 'Os dois valem 25',
            E: 'Não sei'
          },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'De uma folha retangular de 10 cm por 8 cm, recortou-se um quadrado de lado 4 cm. Qual é a área que sobrou?',
        alternativas: { A: '80 cm²', B: '64 cm²', C: '76 cm²', D: '16 cm²', E: 'Não sei' },
        gabarito: 'B'
      }
    },
    {
      numero: 10,
      nome: 'Habilidade 10: Potências e raízes',
      questoes: [
        {
          numero: 1,
          enunciado: 'Quanto é 2⁴?',
          alternativas: { A: '8', B: '16', C: '6', D: '24', E: 'Não sei' },
          gabarito: 'B'
        },
        {
          numero: 2,
          enunciado: 'Qual é o valor de √81?',
          alternativas: { A: '40,5', B: '8', C: '9', D: '18', E: 'Não sei' },
          gabarito: 'C'
        },
        {
          numero: 3,
          enunciado: 'Quanto é (−3)²?',
          alternativas: { A: '9', B: '−9', C: '−6', D: '6', E: 'Não sei' },
          gabarito: 'A'
        },
        {
          numero: 4,
          enunciado: 'Lucas calculou 3² = 6 e √16 = 8. O que está correto dizer?',
          alternativas: {
            A: 'Lucas acertou',
            B: 'O correto é 3² = 9 e √16 = 4',
            C: 'Só 3² = 6 está errado',
            D: 'Só √16 = 8 está errado',
            E: 'Não sei'
          },
          gabarito: 'B'
        }
      ],
      extra: {
        numero: 5,
        enunciado: 'Um jardim quadrado tem área de 49 m². Quanto mede cada lado desse jardim?',
        alternativas: { A: '24,5 m', B: '12,25 m', C: '7 m', D: '49 m', E: 'Não sei' },
        gabarito: 'C'
      }
    }
  ];

  return {
    avaliarHabilidade,
    sugerirEstudo,
    criarRegistroResposta,
    HABILIDADES
  };
}));
