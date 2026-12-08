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

    it('mantém o título visível em viewport mobile', () => {
        cy.viewport(375, 812);
        cy.contains('Carteira de clientes').should('be.visible');
        cy.contains('Ana Silva').should('be.visible');
    });
});
