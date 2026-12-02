import { BillingModel } from '../../models/billing.model';
import { expect, it, describe } from 'vitest';

describe('Billing Model', () => {
    describe('BillingModel', () => {
        it('should have id property', () => {
            const billing: Partial<BillingModel> = { id: 1 };
            expect(billing.id).toBe(1);
        });

        it('should have orcamento property', () => {
            const billing: Partial<BillingModel> = { orcamento: 'orcamento', empresa: 'empresa', tipoOrcamento: 'tipo', emissao: 'emissao', codigoVendedor: '1', codigoCliente: '1', lojaCliente: 'loja', nomeCliente: 'cliente', observacao: 'obs', serie: 'S001', telefone: '123456', total: 100.50 };
            expect(billing.orcamento).toBe('orcamento');
        });

        it('should have total property', () => {
            const billing: Partial<BillingModel> = { orcamento: 'orcamento', empresa: 'empresa', tipoOrcamento: 'tipo', emissao: 'emissao', codigoVendedor: '1', codigoCliente: '1', lojaCliente: 'loja', nomeCliente: 'cliente', observacao: 'obs', serie: 'S001', telefone: '123456', total: 100.50 };
            expect(billing.total).toBe(100.50);
        });
    });
});
