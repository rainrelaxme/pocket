import axios from 'axios';

const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
	timeout: 15000
});

export async function fetchConfig() {
	const { data } = await api.get('/config');
	return data; // { types: [], importances: [], tags: [] }
}

export async function updateConfig(payload) {
	const { data } = await api.put('/config', payload);
	return data;
}

export async function createEntry(entry) {
	const { data } = await api.post('/entries', entry);
	return data; // saved entry
}

export async function listEntries(params) {
	const { data } = await api.get('/entries', { params });
	return data; // { items: [], total: number }
}

export async function deleteEntry(id) {
	const { data } = await api.delete(`/entries/${id}`);
	return data;
}

export async function updateEntry(id, patch) {
	const { data } = await api.patch(`/entries/${id}`, patch);
	return data;
}


