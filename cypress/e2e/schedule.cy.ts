/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Agendamentos web', () => {
    beforeEach(() => {
        stubAppApi();
        visitAuthenticatedApp();
        cy.contains('Agendamento').click();
    });

    it('abre a tela de agendamentos', () => {
        cy.contains('Agendamentos').should('be.visible');
    });

    it('mantém o título visível em viewport mobile', () => {
        cy.viewport(375, 812);
        cy.contains('Agendamentos').should('be.visible');
    });
});
