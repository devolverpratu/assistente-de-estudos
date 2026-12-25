# Registro de Bugs

## Bug 1 — Questões da Habilidade 3 ausentes/divergentes em relação ao AGENTS.md (24/12/2026)

- **O que houve:** Ao copiar os arquivos da implementação da pasta antiga (`index.html`, `regras.js`, `testes.html`, `regras.test.js`), a Habilidade 3 (Operar com números decimais) não estava presente na lista `HABILIDADES` de `index.html`, e os testes não validavam as questões aprovadas.
- **Causa:** A lista `HABILIDADES` ficava definida apenas dentro de `index.html` com as habilidades 1 e 2, sem incluir a Habilidade 3 aprovada no `AGENTS.md` e sem compartilhamento com `testes.html`.
- **Correção:** A lista `HABILIDADES` foi movida para `regras.js` (passando a ser usada tanto por `index.html` quanto por `testes.html`) com a inclusão da Habilidade 3 contendo as 4 questões principais e 1 extra exatamente conforme o `AGENTS.md` (gabarito `1-B, 2-C, 3-A, 4-B, 5-B`).
- **Teste:** Adicionado teste em `testes.html` verificando que `RegrasDiagnostico.HABILIDADES` contém a Habilidade 3 com 4 questões principais, 1 questão extra e o gabarito aprovado (`1-B, 2-C, 3-A, 4-B, 5-B`).
