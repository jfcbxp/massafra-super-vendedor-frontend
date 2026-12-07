export interface HomeMetricTargets {
    quantityItems: number;
    quantitySales: number;
    averageTicket: number;
}

const targetsByCompany: Record<string, HomeMetricTargets> = {
    '01': {
        quantityItems: 1400,
        quantitySales: 450,
        averageTicket: 500,
    },
    '08': {
        quantityItems: 100,
        quantitySales: 50,
        averageTicket: 500,
    },
};

export const getHomeMetricTargets = (company: string): HomeMetricTargets | undefined =>
    targetsByCompany[company.trim()];
