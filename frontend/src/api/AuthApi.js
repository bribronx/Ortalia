import {request} from "./ClientApi.js";

export async function login(email, password) {
    const response = await request('/user/login', {
        method: 'POST',
        body: { email, password }
    });
    
    return response;
}

export async function register(username, email, password) {
    const response = await request('/user/register', {
        method: 'POST',
        body: { username, email, password }
    });
    
    return response;
}

export async function logout() {
    return request('/user/logout', {
        method: 'POST'
    });
}

export async function me() {
    return request('/user/me');
}

export async function updateProfile(username, email, password) {
    return request('/user/me', {
        method: 'PUT',
        body: { username, email, password: password || null }
    });
}