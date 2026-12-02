export interface User {
    sub: string;
    role: string[];
    fullName: string;
    exp: number;
    iat: number;
    picture?: string;
}
