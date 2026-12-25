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

  const PORTUGUES = [
    {
      numero: 1,
      nome: 'Habilidade 1: Localizar informações explícitas e ideia principal',
      questoes: [
        { numero: 1, enunciado: 'Leia: "A biblioteca da escola abrirá às 8h nas segundas e quartas." Em quais dias ela abre às 8h?', alternativas: { A: 'Terças e quintas', B: 'Segundas e quartas', C: 'Todos os dias', D: 'Apenas sextas', E: 'Não sei' }, gabarito: 'B' },
        { numero: 2, enunciado: 'Em um cartaz: "Traga sua garrafinha reutilizável e ajude a reduzir o plástico na escola." Qual é a ideia principal?', alternativas: { A: 'Vender garrafas na escola', B: 'Proibir beber água', C: 'Incentivar o uso de garrafa reutilizável para reduzir plástico', D: 'Trocar os bebedouros', E: 'Não sei' }, gabarito: 'C' },
        { numero: 3, enunciado: 'Leia: "O torneio de xadrez terá 16 participantes, divididos em 4 grupos." Quantos participantes haverá ao todo?', alternativas: { A: '4', B: '16', C: '20', D: '12', E: 'Não sei' }, gabarito: 'B' },
        { numero: 4, enunciado: 'Ana leu a frase "O museu fecha às 17h" e disse que fecha às 15h. O que está correto dizer?', alternativas: { A: 'Ana acertou', B: 'O texto informa que fecha às 17h', C: 'O texto não cita horário', D: 'Fecha ao meio-dia', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Leia: "Devido à chuva, a feira de ciências foi transferida para o ginásio." Por que a feira mudou de lugar?', alternativas: { A: 'Falta de alunos', B: 'Por causa da chuva', C: 'Reforma no ginásio', D: 'Feriado escolar', E: 'Não sei' }, gabarito: 'B' }
    },
    {
      numero: 2,
      nome: 'Habilidade 2: Inferir sentido e informações implícitas',
      questoes: [
        { numero: 1, enunciado: 'Na frase "Pedro tirou o casaco assim que entrou na sala", o que se pode concluir?', alternativas: { A: 'Estava frio na sala', B: 'Estava mais quente dentro da sala', C: 'Pedro perdeu o casaco', D: 'A sala estava vazia', E: 'Não sei' }, gabarito: 'B' },
        { numero: 2, enunciado: 'Em "Depois de estudar a semana inteira, Carla sorriu ao ver a nota", o que o sorriso indica?', alternativas: { A: 'Tristeza', B: 'Satisfação com o resultado', C: 'Cansaço apenas', D: 'Dúvida na prova', E: 'Não sei' }, gabarito: 'B' },
        { numero: 3, enunciado: 'Na expressão "Ele tem um coração de ouro", o que significa "coração de ouro"?', alternativas: { A: 'É muito rico', B: 'É uma pessoa bondosa', C: 'Tem problema de saúde', D: 'Gosta de joias', E: 'Não sei' }, gabarito: 'B' },
        { numero: 4, enunciado: 'Lucas leu "O ônibus passou vazio" e concluiu que havia muita gente dentro. O que está correto?', alternativas: { A: 'Lucas acertou', B: 'Vazio indica que não havia passageiros', C: 'Indica que o ônibus quebrou', D: 'Indica que estava atrasado', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Em "Mariana olhou o relógio e começou a correr", o que provavelmente está acontecendo?', alternativas: { A: 'Ela está atrasada', B: 'Ela quer dormir', C: 'O relógio parou', D: 'Ela chegou cedo demais', E: 'Não sei' }, gabarito: 'A' }
    },
    {
      numero: 3,
      nome: 'Habilidade 3: Gênero textual, finalidade e interlocutor',
      questoes: [
        { numero: 1, enunciado: 'Qual é a finalidade principal de uma receita culinária?', alternativas: { A: 'Contar uma história de ficção', B: 'Ensinar o passo a passo de um preparo', C: 'Convencer o leitor a votar', D: 'Noticiar um acidente', E: 'Não sei' }, gabarito: 'B' },
        { numero: 2, enunciado: 'Um texto com título "Vacinação contra gripe começa segunda-feira" e dados de postos de saúde é:', alternativas: { A: 'Um poema', B: 'Uma notícia ou informativo', C: 'Uma fábula', D: 'Uma piada', E: 'Não sei' }, gabarito: 'B' },
        { numero: 3, enunciado: 'Para quem geralmente é escrito um bilhete escolar colado na agenda do aluno?', alternativas: { A: 'Para os pais ou responsáveis', B: 'Para o prefeito', C: 'Para turistas', D: 'Para jornalistas', E: 'Não sei' }, gabarito: 'A' },
        { numero: 4, enunciado: 'Pedro disse que uma bula de remédio serve para divertir o leitor. O que está correto dizer?', alternativas: { A: 'Pedro acertou', B: 'Serve para orientar sobre o uso seguro do medicamento', C: 'Serve para vender roupas', D: 'É um conto de terror', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Qual gênero textual costuma ter balões de fala e sequência de quadros?', alternativas: { A: 'Artigo de opinião', B: 'História em quadrinhos', C: 'Carta formal', D: 'Lista de compras', E: 'Não sei' }, gabarito: 'B' }
    },
    {
      numero: 4,
      nome: 'Habilidade 4: Coesão e coerência (pronomes, conectivos e pontuação)',
      questoes: [
        { numero: 1, enunciado: 'Em "Marcos comprou um livro e o leu em dois dias", a palavra "o" se refere a:', alternativas: { A: 'Marcos', B: 'Livro', C: 'Dois dias', D: 'Comprou', E: 'Não sei' }, gabarito: 'B' },
        { numero: 2, enunciado: 'Qual conectivo completa melhor: "Estudei bastante, ___ consegui tirar uma boa nota"?', alternativas: { A: 'porém', B: 'portanto', C: 'embora', D: 'apesar de', E: 'Não sei' }, gabarito: 'B' },
        { numero: 3, enunciado: 'Em "Queria ir ao parque, mas começou a chover", a palavra "mas" indica:', alternativas: { A: 'Explicação', B: 'Oposição / contraste', C: 'Tempo', D: 'Lugar', E: 'Não sei' }, gabarito: 'B' },
        { numero: 4, enunciado: 'Ana escreveu: "Comprei lápis borracha caderno e régua." O que falta para melhorar a pontuação?', alternativas: { A: 'Pontos de interrogação', B: 'Vírgulas entre os itens da lista', C: 'Ponto de exclamação no meio', D: 'Aspas em todas as palavras', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Em "As alunas chegaram cedo porque queriam ensaiar", "porque" indica:', alternativas: { A: 'Causa / motivo', B: 'Oposição', C: 'Condição', D: 'Comparação', E: 'Não sei' }, gabarito: 'A' }
    },
    {
      numero: 5,
      nome: 'Habilidade 5: Fato x opinião e argumentos',
      questoes: [
        { numero: 1, enunciado: 'Qual frase apresenta um FATO (e não apenas uma opinião)?', alternativas: { A: 'Matemática é a matéria mais legal', B: 'O Brasil fica na América do Sul', C: 'Esse filme é muito chato', D: 'Verão é a melhor estação', E: 'Não sei' }, gabarito: 'B' },
        { numero: 2, enunciado: 'Qual frase expressa uma OPINIÃO?', alternativas: { A: 'A água ferve a 100 °C ao nível do mar', B: 'A aula começou às 7h30', C: 'Acredito que ler todos os dias melhora a escrita', D: 'O ano tem 12 meses', E: 'Não sei' }, gabarito: 'C' },
        { numero: 3, enunciado: 'Em um texto defendendo mais áreas verdes na cidade, qual é um argumento válido?', alternativas: { A: 'Árvores ajudam a reduzir o calor e melhorar o ar', B: 'Eu não gosto de carros', C: 'Verde é uma cor bonita', D: 'Ninguém anda a pé', E: 'Não sei' }, gabarito: 'A' },
        { numero: 4, enunciado: 'Lucas disse que "A escola tem 12 salas" é uma opinião. O que está correto dizer?', alternativas: { A: 'Lucas acertou', B: 'É um fato, pois pode ser verificado', C: 'É uma metáfora', D: 'É uma ordem', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Em "O projeto de reciclagem reduziu o lixo em 30%, o que mostra sua importância", o trecho "reduziu o lixo em 30%" é:', alternativas: { A: 'Um dado/fato usado como argumento', B: 'Uma opinião sem base', C: 'Uma pergunta', D: 'Um pedido', E: 'Não sei' }, gabarito: 'A' }
    }
  ];

  const HISTORIA = [
    {
      numero: 1,
      nome: 'Habilidade 1: Tempo histórico, fontes históricas e linha do tempo',
      questoes: [
        { numero: 1, enunciado: 'Qual opção é um exemplo de fonte histórica escrita?', alternativas: { A: 'Uma carta antiga', B: 'Uma ponta de flecha de pedra', C: 'Uma pintura na caverna', D: 'Uma música cantada sem registro', E: 'Não sei' }, gabarito: 'A' },
        { numero: 2, enunciado: 'Um século corresponde a quantos anos?', alternativas: { A: '10 anos', B: '50 anos', C: '100 anos', D: '1.000 anos', E: 'Não sei' }, gabarito: 'C' },
        { numero: 3, enunciado: 'O ano de 1500 pertence a qual século?', alternativas: { A: 'Século XIV', B: 'Século XV', C: 'Século XVI', D: 'Século XX', E: 'Não sei' }, gabarito: 'B' },
        { numero: 4, enunciado: 'Pedro disse que apenas documentos escritos servem como fonte histórica. O que está correto?', alternativas: { A: 'Pedro acertou', B: 'Objetos, fotos, relatos orais e construções também são fontes históricas', C: 'Só livros impressos valem', D: 'Fontes históricas não existem', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Em uma linha do tempo, o que significa a sigla "a.C."?', alternativas: { A: 'Antes de Cristo', B: 'Ano Corrente', C: 'Após Cristo', D: 'Antes da Constituição', E: 'Não sei' }, gabarito: 'A' }
    },
    {
      numero: 2,
      nome: 'Habilidade 2: Antiguidade, cidadania e primeiras sociedades',
      questoes: [
        { numero: 1, enunciado: 'Por que muitas civilizações antigas (como Egito e Mesopotâmia) surgiram perto de grandes rios?', alternativas: { A: 'Para facilitar a agricultura, água e transporte', B: 'Porque não havia terra firme longe deles', C: 'Para fugir do sol', D: 'Para construir navios a vapor', E: 'Não sei' }, gabarito: 'A' },
        { numero: 2, enunciado: 'Na Grécia Antiga (Atenas), quem podia participar diretamente das decisões da democracia?', alternativas: { A: 'Todos os moradores, sem exceção', B: 'Apenas homens livres, adultos e filhos de atenienses', C: 'Apenas mulheres e escravizados', D: 'Apenas estrangeiros', E: 'Não sei' }, gabarito: 'B' },
        { numero: 3, enunciado: 'Qual era a principal função das pirâmides no Egito Antigo?', alternativas: { A: 'Escolas públicas', B: 'Túmulos dos faraós', C: 'Mercados de alimentos', D: 'Quartéis militares', E: 'Não sei' }, gabarito: 'B' },
        { numero: 4, enunciado: 'Ana disse que a democracia ateniense era igual à de hoje, onde todos votam. O que está correto?', alternativas: { A: 'Ana acertou', B: 'Na Atenas antiga, mulheres, estrangeiros e escravizados não votavam', C: 'Só estrangeiros votavam', D: 'Não havia votação em Atenas', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'A transição do nomadismo para o sedentarismo na Pré-História ocorreu principalmente por causa:', alternativas: { A: 'Do desenvolvimento da agricultura e domesticação de animais', B: 'Da invenção da internet', C: 'Da construção de fábricas', D: 'Das grandes navegações', E: 'Não sei' }, gabarito: 'A' }
    },
    {
      numero: 3,
      nome: 'Habilidade 3: Idade Média, feudalismo e transição',
      questoes: [
        { numero: 1, enunciado: 'No feudalismo europeu, quem trabalhava nas terras em troca de proteção do senhor feudal?', alternativas: { A: 'Os servos', B: 'Os reis', C: 'Os presidentes', D: 'Os navegadores', E: 'Não sei' }, gabarito: 'A' },
        { numero: 2, enunciado: 'Qual instituição teve enorme poder político, econômico e cultural na Europa Medieval?', alternativas: { A: 'A Igreja Católica', B: 'A ONU', C: 'Os sindicatos industriais', D: 'As bolsas de valores', E: 'Não sei' }, gabarito: 'A' },
        { numero: 3, enunciado: 'O que caracterizou o Renascimento Cultural nos séculos XIV a XVI?', alternativas: { A: 'Valorização da razão, das artes e da cultura greco-romana', B: 'Fim completo das cidades', C: 'Proibição da pintura', D: 'Retorno às cavernas', E: 'Não sei' }, gabarito: 'A' },
        { numero: 4, enunciado: 'Lucas disse que na Idade Média a economia era baseada em fábricas modernas. O que está correto?', alternativas: { A: 'Lucas acertou', B: 'A base era agrária (rural), ligada aos feudos', C: 'Era baseada apenas em petróleo', D: 'Não havia trabalho no campo', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'O crescimento do comércio e das cidades no fim da Idade Média fortaleceu qual grupo social?', alternativas: { A: 'A burguesia', B: 'Os faraós', C: 'Os bandeirantes', D: 'Os gladiadores', E: 'Não sei' }, gabarito: 'A' }
    },
    {
      numero: 4,
      nome: 'Habilidade 4: Grandes Navegações e colonização do Brasil',
      questoes: [
        { numero: 1, enunciado: 'Qual foi um dos principais objetivos das Grandes Navegações europeias no século XV?', alternativas: { A: 'Buscar novas rotas marítimas para especiarias e riquezas', B: 'Explorar o espaço sideral', C: 'Construir ferrovias na América', D: 'Acabar com o comércio', E: 'Não sei' }, gabarito: 'A' },
        { numero: 2, enunciado: 'Qual foi a primeira grande atividade econômica explorada pelos portugueses no litoral do Brasil?', alternativas: { A: 'Extração de pau-brasil', B: 'Indústria automobilística', C: 'Cultivo de soja', D: 'Mineração de petróleo', E: 'Não sei' }, gabarito: 'A' },
        { numero: 3, enunciado: 'Sobre os povos indígenas e africanos no Brasil colonial, é correto afirmar que:', alternativas: { A: 'Foram fundamentais na formação cultural e resistiram à escravização', B: 'Não tiveram influência na cultura brasileira', C: 'Aceitaram tudo sem resistência', D: 'Não viviam no território antes de 1800', E: 'Não sei' }, gabarito: 'A' },
        { numero: 4, enunciado: 'Pedro disse que o Brasil estava vazio quando os portugueses chegaram em 1500. O que está correto?', alternativas: { A: 'Pedro acertou', B: 'O território já era habitado por milhões de indígenas de diversos povos', C: 'Só havia europeus aqui', D: 'Não havia habitantes na América', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'Os quilombos, como o de Palmares, representavam:', alternativas: { A: 'Comunidades de resistência formadas por pessoas escravizadas que fugiam', B: 'Portos portugueses na Europa', C: 'Escolas reais da corte', D: 'Fábricas de tecido', E: 'Não sei' }, gabarito: 'A' }
    },
    {
      numero: 5,
      nome: 'Habilidade 5: Iluminismo, Revolução Industrial e independências',
      questoes: [
        { numero: 1, enunciado: 'Qual era uma das principais ideias do Iluminismo no século XVIII?', alternativas: { A: 'Uso da razão, liberdade e crítica ao absolutismo', B: 'Poder total e sem limites para o rei', C: 'Fim da ciência', D: 'Proibição de livros', E: 'Não sei' }, gabarito: 'A' },
        { numero: 2, enunciado: 'A Revolução Industrial começou na Inglaterra e trouxe como principal mudança:', alternativas: { A: 'O uso de máquinas a vapor e o crescimento das fábricas e cidades', B: 'O fim do uso de energia', C: 'O retorno ao feudalismo', D: 'A proibição do comércio', E: 'Não sei' }, gabarito: 'A' },
        { numero: 3, enunciado: 'Em que ano ocorreu a Independência do Brasil?', alternativas: { A: '1500', B: '1822', C: '1889', D: '1930', E: 'Não sei' }, gabarito: 'B' },
        { numero: 4, enunciado: 'Ana disse que a Revolução Industrial melhorou imediatamente as condições de trabalho, com jornadas curtas. O que está correto?', alternativas: { A: 'Ana acertou', B: 'No início, havia jornadas longas, baixos salários e trabalho infantil', C: 'Não havia operários nas fábricas', D: 'Todos trabalhavam apenas 2 horas por dia', E: 'Não sei' }, gabarito: 'B' }
      ],
      extra: { numero: 5, enunciado: 'A Revolução Francesa de 1789 teve como lema principal:', alternativas: { A: 'Liberdade, Igualdade e Fraternidade', B: 'Ordem e Feudalismo', C: 'Paz e Absolutismo', D: 'Comércio e Império', E: 'Não sei' }, gabarito: 'A' }
    }
  ];

  const MATERIAS = {
    matematica: HABILIDADES,
    portugues: PORTUGUES,
    historia: HISTORIA
  };

  return {
    avaliarHabilidade,
    sugerirEstudo,
    criarRegistroResposta,
    HABILIDADES,
    MATERIAS
  };
}));
