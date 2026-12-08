/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Faturamento web', () => {
    beforeEach(() => {
        stubAppApi();
        cy.intercept('GET', '**/super-vendedor/faturamento/progresso/user123*', {
            body: [
                { periodo: '01/12/2026', total: 20, selected: false },
                { periodo: '04/12/2026', total: 100, selected: false },
                { periodo: '08/12/2026', total: 50, selected: true },
            ],
        }).as('billingProgressSamples');
        cy.intercept('GET', '**/super-vendedor/faturamento/user123/**', {
            body: [
                {
                    id: 1008920,
                    orcamento: '1008920',
                    empresa: 'Empresa A',
                    tipoOrcamento: 'Normal',
                    emissao: '31/01/2024',
                    codigoVendedor: 'user123',
                    codigoCliente: 'C001',
                    lojaCliente: '01',
                    nomeCliente: 'ANTONIO SILVA SOUSA',
                    observacao: '',
                    serie: '1',
                    telefone: '',
                    total: 240.06,
                    frete: 0,
                    valorRA: 0,
                    valorNCC: 200,
                    formaPagamento: 'Dinheiro',
                },
            ],
        }).as('billingItems');
        visitAuthenticatedApp();
        cy.contains('Faturamento').click();
    });

    it('abre a tela de faturamento com os dados do período', () => {
        cy.wait('@billingProgressSamples').its('response.statusCode').should('eq', 200);
        cy.get('[data-testid="billing-title"]').should('be.visible');
    });

    it('mantém o título visível em viewport mobile', () => {
        cy.viewport(375, 812);
        cy.get('[data-testid="billing-title"]').should('be.visible');
        cy.get('[data-testid="billing-overview"]').should('be.visible');
    });

    it('dimensiona as barras proporcionalmente ao faturamento de cada dia', () => {
        cy.wait('@billingProgressSamples');
        cy.get('[data-testid="billing-bar-1"]').then(($small) => {
            const smallHeight = $small[0].getBoundingClientRect().height;
            cy.get('[data-testid="billing-bar-4"]').then(($largest) => {
                const largestHeight = $largest[0].getBoundingClientRect().height;
                cy.get('[data-testid="billing-bar-8"]').then(($middle) => {
                    const middleHeight = $middle[0].getBoundingClientRect().height;
                    expect(smallHeight).to.be.lessThan(middleHeight);
                    expect(middleHeight).to.be.lessThan(largestHeight);
                });
            });
        });
    });

    it('mantém valores e tipo do orçamento em áreas separadas no mobile', () => {
        cy.viewport(375, 812);
        cy.wait('@billingItems');
        cy.get('[data-testid="billing-item"]').should(($item) => {
            const typeBounds = $item.find('[data-testid="billing-item-type"]')[0].getBoundingClientRect();
            const amountBounds = $item.find('[data-testid="billing-item-amounts"]')[0].getBoundingClientRect();

            expect(amountBounds.top).to.be.greaterThan(typeBounds.bottom);
        });
        cy.contains('ANTONIO SILVA SOUSA').should('be.visible');
    });
});
