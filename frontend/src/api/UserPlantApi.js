import { request } from "./ClientApi.js";

export async function getUserPlants(needsWatering = false) {
    const query = needsWatering ? '?needsWatering=true' : '';
    return request(`/userplant${query}`, { method: 'GET' });
}

export async function getUserPlantById(plantId) {
    return request(`/userplant/${plantId}`, { method: 'GET' });
}

export async function addUserPlant(plantId, customWateringIntervalDays = null, lastWateredAt = null) {
    return request('/userplant', {
        method: 'POST',
        body: { plantId, customWateringIntervalDays, lastWateredAt },
    });
}

export async function updateWatering(plantId, lastWateredAt = null, customWateringIntervalDays = null) {
    return request(`/userplant/${plantId}`, {
        method: 'PUT',
        body: { lastWateredAt, customWateringIntervalDays },
    });
}

export async function waterPlant(plantId, lastWateredAt = null) {
    return request(`/userplant/${plantId}/water`, {
        method: 'PATCH',
        body: lastWateredAt ? { lastWateredAt } : undefined,
    });
}

export async function deleteUserPlant(plantId) {
    return request(`/userplant/${plantId}`, { method: 'DELETE' });
}
