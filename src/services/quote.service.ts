import axios, { AxiosResponse } from 'axios';
import { useContext } from 'react';
import { Context } from '../context';
import { Costumer } from '../models/costumer.model';
import { Product } from '../models/product.model';
import { PageResponse } from '../models/page.response.model';
import { QuoteRequest } from '../models/quote.request.model';
import { QuoteResponse } from '../models/quote.response.model';
import { http } from './http.service';

const customerResource = '/cliente/documento';
const customerSearchResource = '/cliente/pesquisa';
const productResource = '/produto';
const quoteResource = '/orcamento';
const pageSize = 10;

export const useQuoteService = () => {
    const context = useContext(Context);

    const authorizedHttp = async () => {
        const auth = await context.validateToken();
        if (!auth?.token) {
            throw new Error('Sua sessão expirou. Entre novamente para continuar.');
        }
        return http(auth.token);
    };

    const getCustomersByDocument = async (
        document: string,
        page = 0,
    ): Promise<PageResponse<Costumer>> => {
        const digits = document.replace(/\D/g, '');
        if (digits.length !== 11 && digits.length !== 14) {
            throw new Error('Informe um CPF ou CNPJ válido.');
        }

        const client = await authorizedHttp();
        const response: AxiosResponse<PageResponse<Costumer>> = await client.get<PageResponse<Costumer>>(
            `${customerResource}/${digits}`,
            { params: { page, size: pageSize } },
        );
        return response.data;
    };

    const getCustomersBySearch = async (
        search: string,
        page = 0,
    ): Promise<PageResponse<Costumer>> => {
        const term = search.trim();
        if (term.length < 3) {
            throw new Error('Digite ao menos três caracteres para pesquisar clientes.');
        }

        const client = await authorizedHttp();
        const response: AxiosResponse<PageResponse<Costumer>> = await client.get<PageResponse<Costumer>>(
            `${customerSearchResource}/${encodeURIComponent(term)}`,
            { params: { page, size: pageSize } },
        );
        return response.data;
    };

    const getProducts = async (
        search: string,
        page = 0,
    ): Promise<PageResponse<Product>> => {
        const term = search.trim();
        if (term.length < 2) {
            throw new Error('Digite ao menos dois caracteres para pesquisar produtos.');
        }

        const client = await authorizedHttp();
        const response: AxiosResponse<PageResponse<Product>> = await client.get<PageResponse<Product>>(
            `${productResource}/${encodeURIComponent(term)}`,
            { params: { page, size: pageSize } },
        );
        return response.data;
    };

    const create = async (request: QuoteRequest): Promise<QuoteResponse> => {
        if (!context.company) {
            throw new Error('Selecione uma loja antes de criar o orçamento.');
        }
        const client = await authorizedHttp();
        const response: AxiosResponse<QuoteResponse> = await client.post<QuoteResponse>(
            quoteResource,
            { ...request, empresa: context.company },
        );
        return response.data;
    };

    const getErrorMessage = (error: unknown): string => {
        if (axios.isAxiosError(error)) {
            if (!error.response) {
                return 'Não foi possível confirmar a resposta do Protheus. Verifique o orçamento antes de tentar novamente.';
            }

            const data = error.response.data as { mensagem?: string; message?: string } | undefined;
            return data?.mensagem ?? data?.message ?? 'Não foi possível concluir a operação.';
        }
        return error instanceof Error ? error.message : 'Não foi possível concluir a operação.';
    };

    return {
        getCustomersByDocument,
        getCustomersBySearch,
        getProducts,
        create,
        getErrorMessage,
    };
};
