import { Costumer } from '../../models/costumer.model';
import { expect, it, describe } from 'vitest';

describe('Costumer Model', () => {
    describe('Costumer', () => {
        it('should have id property', () => {
            const costumer: Costumer = { id: 1, codigo: 'C001', loja: 'Loja A', nome: 'João', nomeFantasia: 'Joao Silva', cgc: '12345678900', telefone: '1199999999', email: 'joao@email.com' };
            expect(costumer.id).toBe(1);
        });

        it('should have name property', () => {
            const costumer: Costumer = { id: 1, codigo: 'C001', loja: 'Loja A', nome: 'João', nomeFantasia: 'Joao Silva', cgc: '12345678900', telefone: '1199999999', email: 'joao@email.com' };
            expect(costumer.nome).toBe('João');
        });

        it('should have phone property', () => {
            const costumer: Costumer = { id: 1, codigo: 'C001', loja: 'Loja A', nome: 'João', nomeFantasia: 'Joao Silva', cgc: '12345678900', telefone: '1199999999', email: 'joao@email.com' };
            expect(costumer.telefone).toBe('1199999999');
        });

        it('should have email property', () => {
            const costumer: Costumer = { id: 1, codigo: 'C001', loja: 'Loja A', nome: 'João', nomeFantasia: 'Joao Silva', cgc: '12345678900', telefone: '1199999999', email: 'joao@email.com' };
            expect(costumer.email).toBe('joao@email.com');
        });
    });
});
