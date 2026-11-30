const url = 'http://localhost:8080/api';

export async function request(endpoint, options = {}) {
    const { method = 'GET', body, headers = {} } = options;

    const config = {
        method,
        headers: {
            ...(body !== undefined && { 'Content-Type': 'application/json' }),
            ...headers,
        },
        credentials: 'include',
    };

    if (body !== undefined) {
        config.body = JSON.stringify(body);
    }

    const response = await fetch(`${url}${endpoint}`, config);


    const text = await response.text();
    let data = null;
    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        const message =
            (data && typeof data === 'object' && (data.message || data.error)) ||
            (typeof data === 'string' && data) ||
            `Errore ${response.status}: ${response.statusText}`;
        const error = new Error(message);
        error.status = response.status;
        throw error;
    }

    return data;
}