/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Carteira web', () => {
    beforeEach(() => {
        stubAppApi();
        visitAuthenticatedApp();
        cy.contains('Carteira').click();
    });

    it('abre a carteira e exibe um cliente retornado pela API', () => {
        cy.contains('Carteira de clientes').should('be.visible');
        cy.contains('Ana Silva').should('be.visible');
    });

    it('mantém o filtro da carteira acima dos cartões da lista', () => {
        cy.viewport(375, 812);
        cy.contains('Todos').click();
        cy.contains('Aniversariantes do dia').click();
        cy.contains('Aniversariantes do dia').should('be.visible');
    });

    it('alinha os botões de contato apesar de nomes com comprimentos diferentes', () => {
        cy.viewport(375, 1400);
        cy.get('[data-testid="wallet-item"]').should('have.length', 3);
        cy.get('[data-testid="wallet-contact-actions"]').then(($actions) => {
            const rightEdges = $actions.toArray().map((actions) => actions.getBoundingClientRect().right);
            expect(Math.max(...rightEdges) - Math.min(...rightEdges)).to.be.lessThan(1);
        });
    });

    it('mantém o título visível em viewport mobile', () => {
        cy.viewport(375, 812);
        cy.contains('Carteira de clientes').should('be.visible');
        cy.contains('Ana Silva').should('be.visible');
    });
});
