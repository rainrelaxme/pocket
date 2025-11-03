import { defineStore } from 'pinia';
import { fetchConfig, updateConfig } from '../services/api';

export const useConfigStore = defineStore('config', {
	state: () => ({
		loading: false,
		types: ['吃', '行', '住', '玩', '乐', '社交'],
		importances: ['必要支出', '可以节省', '正常的额外支出', '兴趣爱好'],
		tags: ['大件']
	}),
	actions: {
		async load() {
			this.loading = true;
			try {
				const data = await fetchConfig();
				if (data?.types) this.types = data.types;
				if (data?.importances) this.importances = data.importances;
				if (data?.tags) this.tags = data.tags;
			} finally {
				this.loading = false;
			}
		},
		async save(payload) {
			this.loading = true;
			try {
				const res = await updateConfig(payload);
				await this.load();
				return res;
			} finally {
				this.loading = false;
			}
		}
	}
});


