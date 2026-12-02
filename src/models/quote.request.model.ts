export interface QuoteItemRequest {
    codigoProduto: string;
    quantidade: number;
}

export interface QuoteRequest {
    codigoCliente?: string;
    lojaCliente?: string;
    itens: QuoteItemRequest[];
}
