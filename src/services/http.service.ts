import axios from 'axios';

export function http(token?: string) {
    const defaultBaseURL = 'http://192.168.2.247:9191/super-vendedor';
    const _baseURL = process.env.EXPO_PUBLIC_API_URL || defaultBaseURL;
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (_baseURL.includes('ngrok')) {
        headers['ngrok-skip-browser-warning'] = '24002023';
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    return axios.create({
        baseURL: _baseURL,
        headers,
        timeout: 120000,
    });
}
