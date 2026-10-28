import {request} from "./ClientApi.js";

export async function login(email, password) {
    return request('/user/login', {
        method: 'POST',
        body: { email, password }
    });
}

export async function register(username, email, password) {
    return request('/user/register', {
        method: 'POST',
        body: { username, email, password }
    });
}