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
    diasTrabalhados: 15,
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

const wallets = [
    {
        id: 1,
        codigo: 'C001',
        empresa: 'Empresa A',
        situacao: 'Ativo',
        codigoVendedor: 'user123',
        codigoCliente: 'C001',
        lojaCliente: '01',
        nomeCliente: 'Ana Silva',
        observacao: '',
        telefone: '11999999999',
        ultimoCodigoVendedor: 'user123',
        ultimaEmpresa: 'Empresa A',
        ultimaCompra: '',
        nascimento: '',
    },
    {
        id: 2,
        codigo: 'C002',
        empresa: 'Empresa A',
        situacao: 'Ativo',
        codigoVendedor: 'user123',
        codigoCliente: 'C002',
        lojaCliente: '01',
        nomeCliente: 'ARMANDA VALDO DE SOUSA E SILVA',
        observacao: '',
        telefone: '11888888888',
        ultimoCodigoVendedor: 'user123',
        ultimaEmpresa: 'Empresa A',
        ultimaCompra: '06/11/2026',
        nascimento: '16/05/1961',
    },
    {
        id: 3,
        codigo: 'C003',
        empresa: 'Empresa A',
        situacao: 'Próximo de inatividade',
        codigoVendedor: 'user123',
        codigoCliente: 'C003',
        lojaCliente: '01',
        nomeCliente: 'ARNALDO CORREA DA SILVA',
        observacao: '',
        telefone: '11777777777',
        ultimoCodigoVendedor: 'user123',
        ultimaEmpresa: 'Empresa A',
        ultimaCompra: '08/05/2026',
        nascimento: '19/03/1975',
    },
];

export function stubAppApi() {
    cy.intercept('OPTIONS', '**/super-vendedor/**', {
        statusCode: 204,
        headers: {
            'access-control-allow-origin': '*',
            'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'access-control-allow-headers': 'Authorization, Content-Type, ngrok-skip-browser-warning',
        },
    });
    cy.intercept('GET', '**/super-vendedor/meta/user123*', { body: meta });
    cy.intercept('GET', '**/super-vendedor/carteira/000001/user123*', {
        body: wallets,
    }).as('walletItems');
    cy.intercept('GET', '**/super-vendedor/carteira/totalizador/**', {
        body: { total: 1, ativos: 1, preInativos: 0, inativos: 0 },
    });
    cy.intercept('GET', '**/super-vendedor/faturamento/progresso/user123*', {
        body: [{ periodo: '31/01/2024', total: 100, selected: true }],
    }).as('billingProgress');
    cy.intercept('GET', '**/super-vendedor/faturamento/user123/2024-01-31*', { body: [] });
    cy.intercept('GET', '**/super-vendedor/faturamento/totalizador/diario/user123/2024-01-31*', {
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
