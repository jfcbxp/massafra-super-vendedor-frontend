import { Wallet } from '../../models/wallet.model';
import { expect, it, describe } from 'vitest';

const makeWallet = (overrides: Partial<Wallet> = {}): Wallet => ({
  id: 1,
  codigo: 'C001',
  empresa: 'Empresa A',
  situacao: 'Ativo',
  ultimoAgendamento: '2024-01-15',
  codigoVendedor: 'V001',
  codigoCliente: 'C001',
  lojaCliente: 'Loja A',
  nomeCliente: 'João Silva',
  observacao: 'obs',
  telefone: '11999999999',
  ultimoCodigoVendedor: 'V000',
  ultimaEmpresa: 'Empresa B',
  ultimaCompra: '2024-01-01',
  nascimento: '01/01/1990',
  ...overrides,
});

describe('Wallet Model', () => {
  describe('Wallet', () => {
    it('should have id property', () => {
      const wallet = makeWallet({ id: 1 });
      expect(wallet.id).toBe(1);
    });

    it('should have codigo property', () => {
      const wallet = makeWallet({ codigo: 'C001' });
      expect(wallet.codigo).toBe('C001');
    });

    it('should have situacao property', () => {
      const wallet = makeWallet({ situacao: 'Ativo' });
      expect(wallet.situacao).toBe('Ativo');
    });

    it('should have nomeCliente property', () => {
      const wallet = makeWallet({ nomeCliente: 'João Silva' });
      expect(wallet.nomeCliente).toBe('João Silva');
    });

    it('should have telefone property', () => {
      const wallet = makeWallet({ telefone: '11999999999' });
      expect(wallet.telefone).toBe('11999999999');
    });
  });
});
