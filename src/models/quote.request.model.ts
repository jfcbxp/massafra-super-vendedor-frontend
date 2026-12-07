export interface QuoteItemRequest {
    codigoProduto: string;
    quantidade: number;
}

export interface QuoteRequest {
    empresa?: string;
    codigoCliente?: string;
    lojaCliente?: string;
    itens: QuoteItemRequest[];
}
