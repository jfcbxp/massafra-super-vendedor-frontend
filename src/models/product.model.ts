export interface ProductStock {
    empresa: string;
    armazem: string;
    fisico: number;
    reservado: number;
    disponivel: number;
}

export interface Product {
    codigo: string;
    descricao: string;
    unidade: string;
    preco: number;
    codigoBarras?: string;
    fatorVenda?: number;
    referencia?: string;
    marca?: string;
    curva?: string;
    precoSaldao?: number;
    precoAvista?: number;
    precoPromocional?: number;
    estoqueLoja?: number;
    estoqueGalpao?: number;
    estoqueCMassafra?: number;
    estoques?: ProductStock[];
}
