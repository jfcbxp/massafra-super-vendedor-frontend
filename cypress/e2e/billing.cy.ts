/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Faturamento web', () => {
    beforeEach(() => {
        stubAppApi();
        visitAuthenticatedApp();
        cy.contains('Faturamento').click();
    });

    it('abre a tela de faturamento com os dados do período', () => {
        cy.wait('@billingProgress').its('response.statusCode').should('eq', 200);
        cy.get('[data-testid="billing-title"]').should('be.visible');
    });

    it('mantém o título visível em viewport mobile', () => {
        cy.viewport(375, 812);
        cy.get('[data-testid="billing-title"]').should('be.visible');
        cy.get('[data-testid="billing-overview"]').should('be.visible');
    });
});
