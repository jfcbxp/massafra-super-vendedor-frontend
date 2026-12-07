import { AxiosResponse } from 'axios';
import { http } from './http.service';
import { Wallet } from '../models/wallet.model';
import { useContext } from 'react';
import { Context } from '../context';

const resourceURL: string = '/carteira';

export const useWalletService = () => {
    const context = useContext(Context);

    const get = async (code: string): Promise<Wallet[]> => {
        let auth = await context.validateToken().then((token) => {
            return token;
        });
        if (!context.company) {
            throw new Error('Selecione uma loja para consultar a carteira.');
        }
        const response: AxiosResponse<Wallet[]> = await http(auth?.token).get<Wallet[]>(
            `${resourceURL}/000001/${code}`,
            { params: { empresa: context.company } },
        );
        return response.data;
    };

    return {
        get,
    };
};
