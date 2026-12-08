# Cypress E2E Tests - Massafra Super Vendedor

## Configuração

O Cypress foi configurado para rodar testes end-to-end contra a aplicação web rodando em `http://localhost:8081`.

## Estrutura de Arquivos

```
massafra-super-vendedor-frontend/
├── cypress.config.ts
└── cypress/
    ├── support/
    │   ├── e2e.ts
    │   └── commands.ts
    ├── e2e/
    │   ├── home.cy.ts
    │   ├── billing.cy.ts
    │   ├── quote.cy.ts
    │   └── wallet.cy.ts
    └── fixtures/
        ├── home.json
        ├── billing.json
        └── wallet.json
```

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run cypress:open:web` | Abre a interface do Cypress no modo web |
| `npm run cypress:run:web` | Roda todos os testes Cypress no modo web |
| `npm run cypress:open` | Abre a interface do Cypress (padrão) |
| `npm run cypress:run` | Roda todos os testes Cypress |

## Executando os Testes

### Modo Web (Recomendado para Desenvolvimento)

```bash
# Inicie a aplicação Expo
npm run web

# Em uma nova terminal, abra o Cypress Studio
npm run cypress:open:web
```

### Rodar Todos os Testes

```bash
npm run cypress:run:web
```

## Seleção de Testes

Para rodar um teste específico:

```bash
npx cypress run --spec "cypress/e2e/home.cy.ts"
```

Para rodar um teste específico dentro de um arquivo:

```bash
npx cypress run --spec "cypress/e2e/home.cy.ts" --grep "Deve navegar para a tela de faturamento"
```

## Comandos Customizados

Adicione comandos customizados em `cypress/support/commands.ts` para simplificar seus testes.

## Estrutura de Testes por Tela

- **Home** (`home.cy.ts`): Testa navegação entre as telas Home, Faturamento e Carteira.
- **Faturamento** (`billing.cy.ts`): Testa visualização de estatísticas, notas fiscais e status de pagamento.
- **Carteira** (`wallet.cy.ts`): Testa visualização de cartões e histórico de transações.

## Fixtures

Os fixtures JSON são usados para parametrizar os testes e facilitar a manutenção. Para atualizar os dados de teste, edite os arquivos em `cypress/fixtures/`.

## Configuração de Ambiente

O Cypress usa a variável de ambiente `env` para configurar diferentes ambientes:

```bash
npm run cypress:run:web -- --env env=web
```

## Dicas

- Os vídeos dos falhos são salvos automaticamente na pasta `cypress/videos/`.
- As capturas de tela em falhas são salvas na pasta `cypress/screenshots/`.
- Use `cy.fixture()` para carregar dados de teste:

```typescript
const home = cy.fixture('home');
cy.visit('/');
cy.get('[data-testid="app-title"]').should('contain', home.home.header.title);
```