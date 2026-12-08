/// <reference types="cypress" />

import { stubAppApi, visitAuthenticatedApp } from '../support/app';

describe('Quote creation', () => {
    beforeEach(() => {
        stubAppApi();
        cy.intercept({
            method: 'GET',
            hostname: '192.168.2.247',
            port: 9090,
            pathname: '/javax.faces.resource/upload/produtos/*',
            query: { ln: 'images' },
        }, { statusCode: 404 }).as('productImageMissing');
        cy.intercept('GET', '**/super-vendedor/cliente/documento/12345678901*', {
            body: {
                content: [{
                    id: 1,
                    codigo: 'C001',
                    loja: '01',
                    nome: 'Ana Silva',
                    nomeFantasia: 'Ana',
                    cgc: '12345678901',
                    telefone: '',
                    email: '',
                }],
                page: 0,
                size: 10,
                totalElements: 1,
                totalPages: 1,
                hasNext: false,
                hasPrevious: false,
            },
        });
        cy.intercept('GET', '**/super-vendedor/produto/P001*', {
            body: {
                content: [{
                    codigo: 'P001',
                    descricao: 'Anel de prata',
                    unidade: 'UN',
                    preco: 12.5,
                    codigoBarras: '7890001',
                    fatorVenda: 1,
                    referencia: 'REF-001',
                    marca: 'Massafra',
                    curva: 'AA',
                    precoSaldao: 11,
                    precoAvista: 12,
                    precoPromocional: 10,
                    estoqueLoja: 5,
                    estoqueGalpao: 8,
                    estoqueCMassafra: 13,
                    estoques: [{
                        empresa: '01',
                        armazem: '02',
                        fisico: 10,
                        reservado: 2,
                        disponivel: 8,
                    }],
                }],
                page: 0,
                size: 10,
                totalElements: 1,
                totalPages: 1,
                hasNext: false,
                hasPrevious: false,
            },
        });
        cy.intercept('POST', '**/super-vendedor/orcamento', {
            body: {
                sucesso: true,
                mensagem: 'Orcamento criado.',
                numero: '000123',
                total: 12.5,
            },
        }).as('createQuote');
        visitAuthenticatedApp();
    });

    it('shows the quote and quick-action shortcuts on the home screen', () => {
        const assertHomeActions = () => {
            cy.get('[data-testid="nav-button-agendamento"]').should('not.exist');
            cy.get('[data-testid="nav-button-carteira"]').should('be.visible');
            cy.get('[data-testid="nav-button-faturamento"]').should('be.visible');
            cy.get('[data-testid="nav-button-orçamento"]').should('be.visible');
            cy.contains('Apuração').should('be.visible');
        };

        assertHomeActions();
        cy.viewport(375, 640);
        assertHomeActions();
    });

    it('creates a quote for a selected customer and product', () => {
        cy.get('[data-testid="nav-button-orçamento"]').click();
        cy.get('[data-testid="quote-title"]').should('be.visible');
        cy.get('[data-testid="quote-open-customer-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-customer-search"]')
            .should('be.visible')
            .and('be.enabled')
            .click()
            .type('12345678901', { delay: 50 })
            .should('have.value', '12345678901');
        cy.get('[data-testid="quote-search-customer"]').click();
        cy.get('[data-testid="quote-customer-C001-01"]').click();

        cy.get('[data-testid="quote-open-product-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-product-search"]').type('P001');
        cy.get('[data-testid="quote-search-products"]').click();
        cy.get('[data-testid="quote-product-P001"]').should('be.visible');
        cy.wait('@productImageMissing')
            .its('request.url')
            .should(
                'equal',
                'http://192.168.2.247:9090/javax.faces.resource/upload/produtos/P001.jpg.xhtml?ln=images',
            );
        cy.get('[data-testid="quote-product-image-P001"] img')
            .should('have.attr', 'src')
            .and('not.include', '192.168.2.247:9090');
        cy.get('[data-testid="quote-stock-toggle-P001"]').click();
        cy.get('[data-testid="quote-product-P001"]').should('contain.text', 'Disponível 8');
        cy.get('[aria-label="Adicionar Anel de prata"]').click();
        cy.get('[data-testid="quote-add-product-P001"]')
            .should('contain.text', '1')
            .and('have.css', 'background-color', 'rgb(36, 122, 75)');
        cy.get('[data-testid="quote-submit"]').should('be.visible');
        cy.get('[data-testid="quote-close-product-modal"]').click();
        cy.wait('@productImageMissing');
        cy.get('[data-testid="quote-line-image-P001"] img')
            .should('have.attr', 'src')
            .and('not.include', '192.168.2.247:9090');
        cy.get('[data-testid="quote-submit"]').click();

        cy.wait('@createQuote').its('request.body').should('deep.equal', {
            codigoCliente: 'C001',
            lojaCliente: '01',
            empresa: '01',
            itens: [{ codigoProduto: 'P001', quantidade: 1 }],
        });
        cy.get('[data-testid="quote-success"]').should('contain.text', '000123');
    });

    it('keeps customer and product selection usable at phone and desktop widths', () => {
        cy.get('[data-testid="nav-button-orçamento"]').click();
        cy.get('[data-testid="quote-title"]').should('be.visible');

        cy.viewport(375, 640);
        cy.get('[data-testid="quote-open-customer-modal"]').scrollIntoView().should('exist');
        cy.get('[data-testid="quote-open-product-modal"]').scrollIntoView().should('exist');
        cy.get('[data-testid="quote-scroll-view"]').should(($scroll) => {
            const element = $scroll[0];
            expect(element.scrollHeight).to.be.greaterThan(element.clientHeight);
        });
        cy.get('[data-testid="quote-scroll-view"]').scrollTo('bottom');
        cy.get('[data-testid="quote-scroll-view"]').should(($scroll) => {
            expect($scroll[0].scrollTop).to.be.greaterThan(0);
        });
        cy.get('[data-testid="quote-open-customer-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-customer-search"]').should('be.visible');
        cy.get('[data-testid="quote-close-customer-modal"]').click();
        cy.get('[data-testid="quote-open-product-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-product-search"]').should('be.visible');
        cy.get('[data-testid="quote-close-product-modal"]').click();

        cy.viewport(1440, 900);
        cy.get('[data-testid="quote-open-customer-modal"]').scrollIntoView().should('exist');
        cy.get('[data-testid="quote-open-product-modal"]').scrollIntoView().should('exist');
    });

    it('shows product search results page by page', () => {
        cy.intercept({
            method: 'GET',
            pathname: '**/super-vendedor/produto/P001',
            query: { page: '0', size: '10' },
        }, {
            body: {
                content: [{ codigo: 'P001', descricao: 'Anel de prata', unidade: 'UN', preco: 12.5 }],
                page: 0,
                size: 10,
                totalElements: 11,
                totalPages: 2,
                hasNext: true,
                hasPrevious: false,
            },
        }).as('firstProductPage');
        cy.intercept({
            method: 'GET',
            pathname: '**/super-vendedor/produto/P001',
            query: { page: '1', size: '10' },
        }, {
            body: {
                content: [{ codigo: 'P002', descricao: 'Colar dourado', unidade: 'UN', preco: 20 }],
                page: 1,
                size: 10,
                totalElements: 11,
                totalPages: 2,
                hasNext: false,
                hasPrevious: true,
            },
        }).as('secondProductPage');

        cy.get('[data-testid="nav-button-orçamento"]').click();
        cy.get('[data-testid="quote-open-customer-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-customer-search"]').type('12345678901');
        cy.get('[data-testid="quote-search-customer"]').click();
        cy.get('[data-testid="quote-customer-C001-01"]').click();
        cy.get('[data-testid="quote-open-product-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-product-search"]').type('P001');
        cy.get('[data-testid="quote-search-products"]').click();
        cy.wait('@firstProductPage');
        cy.get('[data-testid="quote-product-P001"]').should('be.visible');
        cy.contains('Página 1 de 2').should('be.visible');
        cy.get('[aria-label="Próxima página de produtos"]').click();
        cy.wait('@secondProductPage');
        cy.get('[data-testid="quote-product-P002"]').should('be.visible');
        cy.get('[data-testid="quote-product-P001"]').should('not.exist');
        cy.contains('Página 2 de 2').should('be.visible');
    });

    it('creates a quote without choosing a customer', () => {
        cy.get('[data-testid="nav-button-orçamento"]').click();
        cy.contains('cliente padrão do Protheus (000001)').should('be.visible');
        cy.get('[data-testid="quote-open-product-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-product-search"]').type('P001');
        cy.get('[data-testid="quote-search-products"]').click();
        cy.get('[data-testid="quote-product-P001"]').should('be.visible');
        cy.get('[aria-label="Adicionar Anel de prata"]').click();
        cy.get('[data-testid="quote-add-product-P001"]').should('contain.text', '1');
        cy.get('[data-testid="quote-close-product-modal"]').click();
        cy.get('[data-testid="quote-submit"]').click();

        cy.wait('@createQuote').its('request.body').should('deep.equal', {
            empresa: '01',
            itens: [{ codigoProduto: 'P001', quantidade: 1 }],
        });
        cy.get('[data-testid="quote-success"]').should('contain.text', '000123');
    });

    it('shows customer name search results page by page', () => {
        cy.intercept({
            method: 'GET',
            pathname: '**/super-vendedor/cliente/pesquisa/Ana',
            query: { page: '0', size: '10' },
        }, {
            body: {
                content: [{
                    id: 1,
                    codigo: 'C001',
                    loja: '01',
                    nome: 'Ana Silva',
                    nomeFantasia: 'Ana',
                    cgc: '12345678901',
                    telefone: '',
                    email: '',
                }],
                page: 0,
                size: 10,
                totalElements: 11,
                totalPages: 2,
                hasNext: true,
                hasPrevious: false,
            },
        }).as('firstCustomerPage');
        cy.intercept({
            method: 'GET',
            pathname: '**/super-vendedor/cliente/pesquisa/Ana',
            query: { page: '1', size: '10' },
        }, {
            body: {
                content: [{
                    id: 2,
                    codigo: 'C002',
                    loja: '01',
                    nome: 'Ana Santos',
                    nomeFantasia: 'Ana',
                    cgc: '12345678902',
                    telefone: '',
                    email: '',
                }],
                page: 1,
                size: 10,
                totalElements: 11,
                totalPages: 2,
                hasNext: false,
                hasPrevious: true,
            },
        }).as('secondCustomerPage');

        cy.get('[data-testid="nav-button-orçamento"]').click();
        cy.get('[data-testid="quote-open-customer-modal"]').scrollIntoView().click();
        cy.get('[data-testid="quote-customer-search"]').type('Ana');
        cy.get('[data-testid="quote-search-customer"]').click();
        cy.wait('@firstCustomerPage');
        cy.get('[data-testid="quote-customer-C001-01"]').should('be.visible');
        cy.get('[aria-label="Próxima página de clientes"]').click();
        cy.wait('@secondCustomerPage');
        cy.get('[data-testid="quote-customer-C002-01"]').should('be.visible');
        cy.get('[data-testid="quote-customer-C001-01"]').should('not.exist');
        cy.contains('Página 2 de 2').should('be.visible');
    });
});
