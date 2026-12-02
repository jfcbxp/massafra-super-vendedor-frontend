/// <reference types="cypress" />

const user = {
    sub: 'user123',
    role: ['ROLE_USER'],
    fullName: 'Test User',
    exp: 4102444800,
    iat: 0,
};

const meta = {
    id: 1,
    empresa: 'Empresa A',
    tipoVendedor: 'A',
    dataInicial: '01/01/2024',
    dataFinal: '31/01/2024',
    codigoVendedor: 'user123',
    codigo: 'user123',
    dias: 31,
    metaValor: 10000,
    metaProspecto: 10,
    metaQuantidadePecas: 100,
    dataAtualizacao: '31/01/2024',
    horaAtualizacao: '10:00',
    quantidadeProspectos: 2,
    quantidadeReativos: 1,
    ticketMedio: 100,
    quantidadeVendas: 2,
    quantidadeItens: 50,
    totalVendido: 5000,
    quantidadeDevolvido: 0,
    totalDevolvido: 0,
    totalComissao: 0,
    quantidadeCarteira: 1,
    quantidadeClientes: 1,
    atendimentoPercentual: 50,
    progressoPeriodo: 50,
    saldoBase: 0,
};

export function stubAppApi() {
    cy.intercept('OPTIONS', '**/super-vendedor/**', {
        statusCode: 204,
        headers: {
            'access-control-allow-origin': '*',
            'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'access-control-allow-headers': 'Authorization, Content-Type, ngrok-skip-browser-warning',
        },
    });
    cy.intercept('GET', '**/super-vendedor/meta/user123', { body: meta });
    cy.intercept('GET', '**/super-vendedor/agendamento/user123', { body: [] });
    cy.intercept('GET', '**/super-vendedor/agendamento/totalizador/**', {
        body: { total: 0, previstos: 0, faltas: 0, chegadas: 0 },
    });
    cy.intercept('GET', '**/super-vendedor/carteira/000001/user123', {
        body: [
            {
                id: 1,
                codigo: 'C001',
                empresa: 'Empresa A',
                situacao: 'Ativo',
                ultimoAgendamento: '',
                codigoVendedor: 'user123',
                codigoCliente: 'C001',
                lojaCliente: '01',
                nomeCliente: 'Ana Silva',
                observacao: '',
                telefone: '',
                ultimoCodigoVendedor: 'user123',
                ultimaEmpresa: 'Empresa A',
                ultimaCompra: '',
                nascimento: '',
            },
        ],
    });
    cy.intercept('GET', '**/super-vendedor/carteira/totalizador/**', {
        body: { total: 1, ativos: 1, preInativos: 0, inativos: 0 },
    });
    cy.intercept('GET', '**/super-vendedor/faturamento/progresso/user123', {
        body: [{ periodo: '31/01/2024', total: 100, steps: 100, selected: true }],
    }).as('billingProgress');
    cy.intercept('GET', '**/super-vendedor/faturamento/user123/2024-01-31', { body: [] });
    cy.intercept('GET', '**/super-vendedor/faturamento/totalizador/diario/user123/2024-01-31', {
        body: { quantidade: 0, total: 0, credito: 0, liquido: 0 },
    });
}

export function visitAuthenticatedApp() {
    cy.visit('/', {
        onBeforeLoad(win) {
            const payload = btoa(JSON.stringify(user))
                .replace(/\+/g, '-')
                .replace(/\//g, '_')
                .replace(/=+$/, '');
            const token = `e30.${payload}.test-signature`;
            win.localStorage.setItem('@token', JSON.stringify({ token }));
        },
    });
}
