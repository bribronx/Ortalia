import {request} from "./ClientApi.js";

export async function getAllPlants() {
    return request(`/plants/all`, { method: 'GET' });
}

export async function getPlantById(id) {
    return request(`/plants/${id}`, { method: 'GET' });
}