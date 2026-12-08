// Mocks para Cypress - Simula o backend da aplicação

// Mock de requisições HTTP
cy.intercept('GET', '/api/user', {
  body: {
    sub: 'user123',
    nome: 'Joao da Silva',
    email: 'joao@email.com',
    empresa: 'Empresa A',
    tipoVendedor: 'A',
  },
  statusCode: 200,
});

cy.intercept('GET', '/api/meta/user123', {
  body: {
    progressoPeriodo: 75,
    metaValor: 10000,
    totalVendido: 7500,
    metaProspecto: 100,
    quantidadeProspectos: 70,
    saldoBase: 500,
    ticketMedio: 50,
    quantidadeItens: 50,
    dataAtualizacao: '2024-01-15T10:00:00Z',
    horaAtualizacao: '10:00',
    dataInicial: '01/01/2024',
    dataFinal: '31/01/2024',
    tipoVendedor: 'A',
    empresa: 'Empresa A',
  },
  statusCode: 200,
});

cy.intercept('GET', '/api/scheduling/user123', {
  body: [
    {
      id: 1,
      nomeCliente: 'Maria Silva',
      lojaCliente: 'Loja 1',
      valor: 150.00,
      dataAgendamento: '2024-01-15',
      horaInicial: '09:00',
      horaFinal: '10:00',
      codigoVendedor: 'user123',
      observacao: 'Primeiro atendimento',
      status: 'pendente',
    },
    {
      id: 2,
      nomeCliente: 'Joao Souza',
      lojaCliente: 'Loja 2',
      valor: 200.00,
      dataAgendamento: '2024-01-15',
      horaInicial: '14:00',
      horaFinal: '15:00',
      codigoVendedor: 'user123',
      observacao: 'Segunda visita',
      status: 'confirmado',
    },
  ],
  statusCode: 200,
});

cy.intercept('GET', '/api/scheduling-totalizers/daily/user123', {
  body: {
    total: 350.00,
    previstos: 500.00,
    faltas: 0,
    chegadas: 2,
  },
  statusCode: 200,
});

cy.intercept('GET', '/api/scheduling-totalizers/monthly/user123', {
  body: {
    total: 4500.00,
    previstos: 5000.00,
    faltas: 10.00,
    chegadas: 15,
  },
  statusCode: 200,
});

cy.intercept('GET', '/api/billing/user123', {
  body: [
    {
      id: 1,
      data: '2024-01-15',
      valor: 150.00,
      produto: 'Pare de farol',
      status: 'confirmado',
    },
    {
      id: 2,
      data: '2024-01-15',
      valor: 200.00,
      produto: 'Pare de farol',
      status: 'confirmado',
    },
    {
      id: 3,
      data: '2024-01-14',
      valor: 180.00,
      produto: 'Farol',
      status: 'confirmado',
    },
  ],
  statusCode: 200,
});

cy.intercept('GET', '/api/wallet/user123', {
  body: [
    { id: 1, nome: 'Pare de Farol', valor: 5000, data: '2024-01-15' },
    { id: 2, nome: 'Farol', valor: 3500, data: '2024-01-15' },
    { id: 3, nome: 'Mudanca de Cor', valor: 2000, data: '2024-01-15' },
  ],
  statusCode: 200,
});