# Orientações do projeto: Assistente de estudos de Matemática

Contexto atualizado em 24/12/2026.

## Quem é o usuário
Professor e idealizador do projeto, totalmente iniciante em programação.

## O projeto
Descobrir lacunas e pontos fortes em Matemática (5º ao 8º ano, BNCC) de alunos do 8º ano e sugerir o que estudar primeiro. Depois, ajudar o professor a reconstruir a base e a preparar aulas para a turma.

## Seu papel (Antigravity)
Você constrói e testa o app. O planejamento e a revisão do conteúdo são feitos pelo professor com o Claude. Não mude o mapa, as questões ou as regras sem o OK do professor.

## Regras obrigatórias
1. Responda em português simples, um passo por vez, e diga como conferir se deu certo.
2. Antes de criar ou alterar código, explique o plano e espere o OK.
3. Nunca peça nem use dados reais de alunos. Use apenas códigos inventados (A-001).
4. Para todo bug: reproduza, crie um teste, corrija, rode todos os testes e registre no BUGS.md (o que houve, causa e teste). Todo bug corrigido ganha um teste de regressão; nenhum teste é apagado ou enfraquecido para passar; rodar tudo antes de encerrar a etapa e conferir o resultado no GitHub depois do push.
5. O app usado por alunos não pode chamar a API do Gemini (os termos proíbem uso com menores de 18 anos).
6. Nunca grave senhas ou chaves de API no código nem no GitHub.
7. No fim de cada conversa, resuma: o que foi feito, decisões e próximo passo.
8. Ao final de cada etapa, diga o que adicionar no Projeto do Claude e neste AGENTS.md, e onde.
9. Depois de cada etapa aprovada e testada, faça commit e push, avisando antes.

## Primeira versão (cinco passos aprovados)
1. Apresentar perguntas ligadas a habilidades.
2. Registrar as respostas.
3. Analisar acertos e erros por habilidade, guardando a alternativa marcada.
4. Indicar o resultado: consolidada, inconclusiva ou precisa de reforço.
5. Sugerir o que estudar pelos pré-requisitos.

A correção é feita por regras fixas, sem IA.

## Mapa de habilidades (aprovado)
| Nº | Habilidade | Ano | Depende de |
|---|---|---|---|
| 1 | Quatro operações com números naturais e problemas | 5º | nenhuma |
| 2 | Comparar e reconhecer frações equivalentes | 5º | 1 |
| 3 | Operar com números decimais | 5º e 6º | 1, 2 |
| 4 | Somar e subtrair frações com denominadores diferentes | 6º | 2 |
| 5 | Porcentagens, aumentos e descontos | 5º ao 7º | 2, 3 |
| 6 | Operações com números inteiros | 7º | 1 |
| 7 | Problemas de proporcionalidade | 6º ao 8º | 2, 3 |
| 8 | Expressões algébricas e equações do 1º grau | 7º | 4, 6 |
| 9 | Perímetro e área de figuras planas | 5º ao 8º | 1, 3 |
| 10 | Potências e raízes | 8º | 3, 6 |

Os códigos da BNCC precisam ser conferidos no documento oficial. A EF08MA08 (sistemas de equações) tem sugestão de ficar para a segunda versão.

## Regra de resultado
Regra (4 questões principais): 4 acertos = consolidada; 3 = inconclusiva (usar a extra ou mais uma do tipo que errou); 0 a 2 = precisa de reforço. E é sempre "Não sei".

## Questões aprovadas: habilidade 1: quatro operações
1. Quanto é 1.005 − 378? A) 1.373  B) 737  C) 627  D) 727  E) Não sei
2. Quanto é 24 × 15? A) 360  B) 144  C) 220  D) 39  E) Não sei
3. 158 alunos vão a um passeio em vans de 12 lugares. Quantas vans são necessárias, no mínimo? A) 13  B) 14  C) 170  D) 12  E) Não sei
4. Quanto é 587 + 946? A) 1.423  B) 1.533  C) 1.433  D) 1.523  E) Não sei

5 (extra). Quanto é 144 ÷ 6? A) 24  B) 26  C) 138  D) 864  E) Não sei

Gabarito: 1-C, 2-A, 3-B, 4-B, 5-A.

## Questões aprovadas: habilidade 2: frações
1. Qual fração é equivalente a 2/3? A) 3/4  B) 4/6  C) 2/6  D) 6/6  E) Não sei
2. Maria comeu 3/4 de uma pizza e João comeu 5/8 de outra, do mesmo tamanho. Quem comeu mais? A) João  B) Maria  C) Comeram a mesma quantidade  D) Não dá para comparar, porque os números de baixo são diferentes  E) Não sei
3. Complete: 3/4 = ?/20. A) 15  B) 19  C) 3  D) 12  E) Não sei
4. Qual é a forma mais simples de 12/18? A) 6/9  B) 2/3  C) 2/8  D) 4/6  E) Não sei
5 (extra). Qual opção mostra as frações da menor para a maior? A) 1/2, 2/5, 7/10  B) 2/5, 1/2, 7/10  C) 7/10, 2/5, 1/2  D) 7/10, 1/2, 2/5  E) Não sei

Gabarito: 1-B, 2-B, 3-A, 4-B, 5-B.

## Questões aprovadas: habilidade 3: números decimais
1. 4,5 + 2,38? A) 2,83  B) 6,88  C) 6,43  D) 68,8  E) Não sei
2. Qual é o maior? A) 0,125  B) 0,75  C) 0,8  D) 0,09  E) Não sei
3. Ana comprou 3 cadernos de R$ 4,75 e pagou com R$ 20,00. Troco? A) R$ 5,75  B) R$ 15,25  C) R$ 14,25  D) R$ 6,75  E) Não sei
4. Pedro disse que 2,5 × 0,4 = 10. O correto? A) Pedro acertou  B) É 1  C) É 0,1  D) É 2,9  E) Não sei
5 (extra). Fita de 6 m em pedaços de 0,5 m. Quantos? A) 3  B) 12  C) 1,2  D) 5,5  E) Não sei

Gabarito: 1-B, 2-C, 3-A, 4-B, 5-B.

## Questões aprovadas: habilidade 4: somar e subtrair frações com denominadores diferentes
1. Quanto é 1/2 + 1/4? A) 2/6  B) 3/4  C) 2/4  D) 1/6  E) Não sei
2. João bebeu 2/3 de uma garrafa de suco pela manhã e 1/6 à tarde. Que fração da garrafa ele bebeu ao todo? A) 3/9  B) 3/6  C) 5/6  D) 1/2  E) Não sei
3. Quanto é 3/4 − 1/8? A) 2/4  B) 5/8  C) 2/8  D) 1/2  E) Não sei
4. Maria fez a conta 2/5 + 1/3 = 3/8. O que está correto dizer? A) Maria acertou a conta  B) O resultado correto é 11/15  C) O resultado correto é 3/15  D) O resultado correto é 2/15  E) Não sei
5 (extra). De um bolo inteiro, Ana comeu 1/2 e Pedro comeu 1/3. Que fração do bolo sobrou? A) 5/6  B) 1/6  C) 2/5  D) 1/5  E) Não sei

Gabarito: 1-B, 2-C, 3-B, 4-B, 5-B.

## Questões aprovadas: habilidade 5: porcentagens, aumentos e descontos
1. Quanto é 25% de 200? A) 25  B) 50  C) 80  D) 175  E) Não sei
2. Uma mochila custava R$ 120,00 e teve um desconto de 10%. Qual é o novo preço? A) R$ 12,00  B) R$ 110,00  C) R$ 108,00  D) R$ 132,00  E) Não sei
3. O salário de Carlos era R$ 1.000,00 e aumentou 20%. Quanto ele passou a receber? A) R$ 1.200,00  B) R$ 200,00  C) R$ 1.020,00  D) R$ 800,00  E) Não sei
4. Em uma turma de 40 alunos, 50% gostam de futebol. Ana disse que isso equivale a 10 alunos. O que está correto dizer? A) Ana acertou  B) O correto é 20 alunos  C) O correto é 5 alunos  D) O correto é 30 alunos  E) Não sei
5 (extra). De um total de 80 páginas de um livro, Lucas já leu 3/4. Que porcentagem do livro ele já leu? A) 25%  B) 34%  C) 75%  D) 60%  E) Não sei

Gabarito: 1-B, 2-C, 3-A, 4-B, 5-C.

## Questões aprovadas: habilidade 6: operações com números inteiros
1. Quanto é −8 + 5? A) −13  B) −3  C) 3  D) 13  E) Não sei
2. A temperatura em uma cidade era de −4 °C pela manhã e subiu 7 °C à tarde. Qual foi a temperatura à tarde? A) −11 °C  B) 11 °C  C) 3 °C  D) −3 °C  E) Não sei
3. Quanto é (−4) × (−6)? A) −24  B) 24  C) −10  D) 10  E) Não sei
4. Pedro calculou 10 − (−3) = 7. O que está correto dizer? A) Pedro acertou  B) O resultado correto é 13  C) O resultado correto é −7  D) O resultado correto é −13  E) Não sei
5 (extra). Uma conta bancária tinha saldo de −R$ 50,00 e recebeu um depósito de R$ 30,00. Qual é o novo saldo? A) −R$ 80,00  B) R$ 20,00  C) −R$ 20,00  D) R$ 80,00  E) Não sei

Gabarito: 1-B, 2-C, 3-B, 4-B, 5-C.

## Diversidade das perguntas
Variar os tipos para obter mais informação: cálculo direto, problema do cotidiano, comparação, achar o erro e interpretação. Cada alternativa errada deve indicar um possível erro.

## Plano do protótipo (APROVADO pelo professor)
- Uma página que abre no navegador, sem internet, banco de dados ou IA.
- Só habilidades 1 e 2, com aluno identificado por código inventado.
- Tela da prova e tela do relatório (alternativas marcadas, resultado e o que estudar primeiro).
- Se acertar 3 de 4, mostrar a questão extra. O resultado continua inconclusivo e o relatório mostra a extra para o professor avaliar.
- Se as duas habilidades precisarem de reforço, sugerir começar pela 1.
- Criar testes automáticos para a regra de resultado.
- Sem banco de dados agora, mas registrar cada resposta com: código inventado do aluno, data, habilidade, número da questão, alternativa marcada e se acertou, para permitir salvar no futuro.

## Situação atual
- Feito: plano, Projeto no Claude, repositório no GitHub, mapa de habilidades, questões das habilidades 1, 2 e 3, plano do protótipo e da habilidade 3 aprovados, protótipo das habilidades 1, 2 e 3 criado e testado pelo professor (`index.html` e `testes.html`).
- Pendente: conferir a BNCC, criar as questões das habilidades 4 a 10, decidir se o aluno ou o professor usa primeiro, ativar a verificação em duas etapas.
- Etapa futura (antes do uso por alunos): melhorar o visual (uma pergunta por vez, barra de progresso, letras grandes, bom contraste, uso no celular e mensagens encorajadoras), sempre mostrando o plano antes para o professor aprovar.
