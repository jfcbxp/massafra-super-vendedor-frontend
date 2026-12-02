/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Home web', () => {
    beforeEach(() => {
        stubAppApi();
        visitAuthenticatedApp();
    });

    it('exibe o usuário e os atalhos principais', () => {
        cy.contains('Test User').should('be.visible');
        cy.contains('Agendamento').should('be.visible');
        cy.contains('Carteira').should('be.visible');
        cy.contains('Faturamento').should('be.visible');
    });

    it('abre a tela de agendamentos', () => {
        cy.contains('Agendamento').click();
        cy.contains('Agendamentos').should('be.visible');
    });

    it('abre a tela da carteira', () => {
        cy.contains('Carteira').click();
        cy.contains('Carteira de Clientes').should('be.visible');
    });

    it('abre a tela de faturamento', () => {
        cy.contains('Faturamento').click();
        cy.get('[data-testid="billing-title"]').should('be.visible');
    });

    it('mantém o conteúdo principal visível em mobile, tablet e desktop', () => {
        cy.viewport(375, 812);
        cy.contains('Test User').should('be.visible');

        cy.viewport(768, 1024);
        cy.contains('Test User').should('be.visible');

        cy.viewport(1440, 900);
        cy.contains('Test User').should('be.visible');
    });
});
