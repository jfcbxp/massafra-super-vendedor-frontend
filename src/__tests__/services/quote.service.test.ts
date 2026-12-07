import { useQuoteService } from '../../services/quote.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

const mockValidateToken = vi.fn().mockResolvedValue({ token: 'mock-token' });
const mockGet = vi.fn();
const mockPost = vi.fn();

vi.mock('../../context', () => ({
    Context: { _currentValue: { validateToken: vi.fn() } },
}));

vi.mock('react', async (importOriginal) => {
    const actual = await importOriginal() as any;
    return {
        ...actual,
        useContext: vi.fn(() => ({ validateToken: mockValidateToken, company: '08' })),
    };
});

vi.mock('../../services/http.service', () => ({
    http: vi.fn(() => ({
        get: mockGet,
        post: mockPost,
    })),
}));

describe('Quote Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockValidateToken.mockResolvedValue({ token: 'mock-token' });
    });

    it('normalizes CPF/CNPJ before searching customers', async () => {
        const page = {
            content: [{ id: 1, codigo: 'C001', loja: '01' }],
            page: 0,
            size: 10,
            totalElements: 1,
            totalPages: 1,
            hasNext: false,
            hasPrevious: false,
        };
        mockGet.mockResolvedValue({ data: page });
        const service = useQuoteService();

        await expect(service.getCustomersByDocument('123.456.789-01')).resolves.toEqual(page);
        expect(mockGet).toHaveBeenCalledWith('/cliente/documento/12345678901', {
            params: { page: 0, size: 10 },
        });
    });

    it('rejects invalid customer documents before making a request', async () => {
        const service = useQuoteService();

        await expect(service.getCustomersByDocument('123')).rejects.toThrow('CPF ou CNPJ válido');
        expect(mockGet).not.toHaveBeenCalled();
    });

    it('searches customers by name using a paginated endpoint', async () => {
        mockGet.mockResolvedValue({ data: { content: [], page: 1, size: 10, totalElements: 11, totalPages: 2 } });
        const service = useQuoteService();

        await expect(service.getCustomersBySearch(' Ana Silva ', 1)).resolves.toMatchObject({
            page: 1,
            totalPages: 2,
        });
        expect(mockGet).toHaveBeenCalledWith('/cliente/pesquisa/Ana%20Silva', {
            params: { page: 1, size: 10 },
        });
    });

    it('requests products one page at a time', async () => {
        mockGet.mockResolvedValue({ data: { content: [], page: 0, size: 10, totalElements: 0, totalPages: 0 } });
        const service = useQuoteService();

        await service.getProducts('Colar');
        expect(mockGet).toHaveBeenCalledWith('/produto/Colar', {
            params: { page: 0, size: 10 },
        });
    });

    it('submits product codes and quantities without client-side prices', async () => {
        const quoteResponse = { sucesso: true, mensagem: 'ok', numero: '000123', total: 25 };
        mockPost.mockResolvedValue({ data: quoteResponse });
        const service = useQuoteService();

        await expect(
            service.create({
                codigoCliente: 'C001',
                lojaCliente: '01',
                itens: [{ codigoProduto: 'P001', quantidade: 2 }],
            }),
        ).resolves.toEqual(quoteResponse);
        expect(mockPost).toHaveBeenCalledWith('/orcamento', {
            empresa: '08',
            codigoCliente: 'C001',
            lojaCliente: '01',
            itens: [{ codigoProduto: 'P001', quantidade: 2 }],
        });
    });

    it('submits a quote without optional customer fields', async () => {
        const quoteResponse = { sucesso: true, mensagem: 'ok', numero: '000124', total: 25 };
        mockPost.mockResolvedValue({ data: quoteResponse });
        const service = useQuoteService();

        await expect(
            service.create({
                itens: [{ codigoProduto: 'P001', quantidade: 1 }],
            }),
        ).resolves.toEqual(quoteResponse);
        expect(mockPost).toHaveBeenCalledWith('/orcamento', {
            empresa: '08',
            itens: [{ codigoProduto: 'P001', quantidade: 1 }],
        });
    });
});
