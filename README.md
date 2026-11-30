# FinanceAI

**Gest�o financeira pessoal com mais clareza.**

FinanceAI � uma interface responsiva para acompanhar receitas, despesas, objetivos e fluxo de caixa. Esta entrega � uma nova interface demonstrativa criada a partir dos arquivos de configura��o enviados; o c�digo-fonte das telas e do backend do OpenLedger n�o veio junto.

## O que est� inclu�do

- Dashboard responsivo em portugu�s do Brasil.
- Cart�es de saldo, receitas e despesas.
- Gr�fico ilustrativo de fluxo de caixa.
- Objetivos financeiros com barras de progresso.
- Pesquisa de transa��es.
- Formul�rio para adicionar movimenta��es na demonstra��o.
- Identifica��o vis�vel de dados ilustrativos.

Os valores iniciais s�o fict�cios e servem somente para demonstrar a interface. O formul�rio mant�m novas movimenta��es no estado da tela atual; esta vers�o n�o inclui autentica��o, API ou persist�ncia em banco de dados.

## Tecnologias

- Next.js 16, React 19 e TypeScript
- Recharts e Lucide React
- Tailwind CSS 4 e CSS pr�prio para a identidade visual

## Executar localmente

Requer Node.js 20 ou superior. Na pasta do projeto, execute:

    npm install
    npm run dev

Depois abra http://localhost:3000.

## Sobre a origem do projeto

Os arquivos recebidos incluem configura��es, documenta��o e uma licen�a MIT, mas n�o o c�digo original das telas, componentes, servidor ou banco de dados. Por isso, esta pasta cont�m uma interface nova para FinanceAI e n�o afirma preservar funcionalidades do backend original. Mantenha o arquivo LICENSE e confirme os cr�ditos do OpenLedger original ao adicionar sua fonte completa.

## Pr�xima etapa

Para ligar esta interface ao sistema original, adicione o c�digo de app, components, public, server, esquema do banco e os demais arquivos da aplica��o. Nunca publique um arquivo .env real.
