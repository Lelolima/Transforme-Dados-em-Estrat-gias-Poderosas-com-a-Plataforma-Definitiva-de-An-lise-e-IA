# Data Intelligence Platform

Painel local de **qualidade de dados**, com seis registros fictícios e filtro por região. O navegador recalcula cobertura e média para o recorte selecionado. Zero explícito é válido; dado ausente não vira zero. O painel não envia dados, não pede credenciais e não faz chamadas à API.

![Diagrama ilustrativo animado: escolher região, observar a cobertura e conferir os registros.](docs/demo.svg)

A animação é ilustrativa e respeita a preferência de movimento reduzido. A interação real está no painel local.

## Testar em menos de um minuto

Requer Node.js 20+ e npm. A instalação baixa as dependências; depois, o aplicativo roda localmente.

```bash
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173) e mude **Região**:

- **Todas:** quatro valores válidos em seis registros (66,7% de cobertura), média de R$ 115,00.
- **Sul:** o zero entra na média, a observação ausente não. Média de R$ 60,00.
- **Nordeste:** não há valor válido. A cobertura é 0% e a média fica indisponível.

A cobertura é o número de valores válidos dividido pelo total do recorte. A média usa somente os valores válidos. Valores não finitos são inválidos, não ausentes. Não há upload ou fonte em tempo real. A demonstração não é um sistema de ETL em produção e não implementa backend, banco de dados, ML ou colaboração.

## Qualidade

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

- React, TypeScript, Vite e Tailwind.
- Testes da agregação e da UI com Vitest e Testing Library.
- CI em `.github/workflows/ci.yml`.

Não há arquivo `LICENSE` no repositório. A menção histórica a MIT não é acompanhada do texto da licença.
