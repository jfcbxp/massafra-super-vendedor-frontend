
import { Schedule } from '../../models/schedule.model';
import { expect, it, describe } from 'vitest';

describe('Schedule Model', () => {
    describe('Schedule', () => {
        it('should have id property', () => {
            const schedule: Partial<Schedule> = { id: 1 };
            expect(schedule.id).toBe(1);
        });

        it('should have dataAgendamento property', () => {
            const schedule: Partial<Schedule> = { dataAgendamento: '2024-01-15' };
            expect(schedule.dataAgendamento).toBe('2024-01-15');
        });

        it('should have horaInicial property', () => {
            const schedule: Partial<Schedule> = { horaInicial: '09:00' };
            expect(schedule.horaInicial).toBe('09:00');
        });

        it('should have horaFinal property', () => {
            const schedule: Partial<Schedule> = { horaFinal: '18:00' };
            expect(schedule.horaFinal).toBe('18:00');
        });

        it('should have status property', () => {
            const schedule: Partial<Schedule> = { situacao: 'pending' };
            expect(schedule.situacao).toBe('pending');
        });

        it('should have notes property', () => {
            const schedule: Partial<Schedule> = { observacao: 'Meeting with client' };
            expect(schedule.observacao).toBe('Meeting with client');
        });

        it('should have location property', () => {
            const schedule: Partial<Schedule> = { lojaCliente: 'Address 123' };
            expect(schedule.lojaCliente).toBe('Address 123');
        });
    });
});
