import { AxiosResponse } from 'axios';
import { http } from './http.service';
import { BillingProgress } from '../models/billing.progress.model';
import { useContext } from 'react';
import { Context } from '../context';

const resourceURL: string = '/faturamento/progresso';

export const useBillingProgressService = () => {
    const context = useContext(Context);

    const get = async (code: string): Promise<BillingProgress[]> => {
        let auth = await context.validateToken().then((token) => {
            return token;
        });
        if (!context.company) {
            throw new Error('Selecione uma loja para consultar o faturamento.');
        }
        const response: AxiosResponse<BillingProgress[]> = await http(auth?.token).get<BillingProgress[]>(
            `${resourceURL}/${code}`,
            { params: { empresa: context.company } },
        );
        return response.data;
    };

    return {
        get,
    };
};
