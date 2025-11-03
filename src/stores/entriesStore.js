import { defineStore } from 'pinia';
import { createEntry, listEntries, deleteEntry, updateEntry } from '../services/api';
import dayjs from 'dayjs';

export const useEntriesStore = defineStore('entries', {
	state: () => ({
		loading: false,
		items: [],
		total: 0,
		filters: {
			month: dayjs().format('YYYY-MM'),
			type: '',
			importance: '',
			tag: ''
		}
	}),
	actions: {
		async add(entry) {
			const saved = await createEntry(entry);
			this.items.unshift(saved);
			this.total += 1;
			return saved;
		},
		async load(params = {}) {
			this.loading = true;
			try {
				const merged = { ...this.filters, ...params };
				const data = await listEntries(merged);
				this.items = data.items || [];
				this.total = data.total ?? this.items.length;
			} finally {
				this.loading = false;
			}
		},
		async remove(id) {
			await deleteEntry(id);
			this.items = this.items.filter(i => i.id !== id);
			this.total = Math.max(0, this.total - 1);
		},
		async patch(id, patch) {
			const updated = await updateEntry(id, patch);
			const idx = this.items.findIndex(i => i.id === id);
			if (idx !== -1) this.items[idx] = updated;
			return updated;
		}
	}
});


