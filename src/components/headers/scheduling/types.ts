export interface HeaderProps {
    navigation: {
        navigate: (route: string) => void;
    };
    dailyTotal: number;
    monthlyTotal: number;
    dailyPredicted: number;
    monthlyPredicted: number;
    dailyAbsences: number;
    monthlyAbsences: number;
    dailyArrivals: number;
    monthlyArrivals: number;
}