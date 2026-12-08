/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Home web', () => {
    beforeEach(() => {
        stubAppApi();
        visitAuthenticatedApp();
    });

    it('exibe o usuário e os atalhos principais', () => {
        cy.contains('Olá, Test').should('be.visible');
        cy.contains('Carteira').should('be.visible');
        cy.contains('Faturamento').should('be.visible');
    });

    it('abre a tela da carteira', () => {
        cy.contains('Carteira').click();
        cy.contains('Carteira de clientes').should('be.visible');
    });

    it('abre a tela de faturamento', () => {
        cy.contains('Faturamento').click();
        cy.get('[data-testid="billing-title"]').should('be.visible');
    });

    it('mantém o conteúdo principal visível em mobile, tablet e desktop', () => {
        cy.viewport(375, 812);
        cy.contains('Olá, Test').should('be.visible');

        cy.viewport(768, 1024);
        cy.contains('Olá, Test').should('be.visible');

        cy.viewport(1440, 900);
        cy.contains('Olá, Test').should('be.visible');
    });

    it('permite rolar até a apuração em uma tela mobile baixa', () => {
        cy.viewport(375, 640);
        cy.get('[data-testid="home-content-scroll"]').should(($scroll) => {
            expect($scroll[0].scrollHeight).to.be.greaterThan($scroll[0].clientHeight);
        });
        cy.get('[data-testid="home-content-scroll"]').scrollTo('bottom');
        cy.contains('Apuração').should('be.visible');
    });
});
