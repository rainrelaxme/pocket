<template>
	<div class="card col" style="gap:12px;">
		<h3 style="margin:0;">配置</h3>
		<div class="row" style="align-items:flex-start;">
			<div class="col" style="flex:1;">
				<label>类型（每行一个）</label>
				<textarea v-model="typesText" rows="8"></textarea>
			</div>
			<div class="col" style="flex:1;">
				<label>重要性（每行一个）</label>
				<textarea v-model="importancesText" rows="8"></textarea>
			</div>
			<div class="col" style="flex:1;">
				<label>tag（每行一个）</label>
				<textarea v-model="tagsText" rows="8"></textarea>
			</div>
		</div>
		<div class="row">
			<button class="btn primary" :disabled="saving" @click="save">{{ saving ? '保存中…' : '保存' }}</button>
			<button class="btn" @click="resetLocal">重置未保存修改</button>
		</div>
		<div class="muted">这些配置会应用于录入表单，并通过接口保存。</div>
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useConfigStore } from '../stores/configStore';

const store = useConfigStore();
const saving = ref(false);

const typesText = ref('');
const importancesText = ref('');
const tagsText = ref('');

function loadLocal() {
	typesText.value = store.types.join('\n');
	importancesText.value = store.importances.join('\n');
	tagsText.value = store.tags.join('\n');
}

function resetLocal() { loadLocal(); }

async function save() {
	saving.value = true;
	try {
		const payload = {
			types: splitLines(typesText.value),
			importances: splitLines(importancesText.value),
			tags: splitLines(tagsText.value)
		};
		await store.save(payload);
		loadLocal();
	} finally {
		saving.value = false;
	}
}

function splitLines(text) {
	return text
		.split(/\r?\n/)
		.map(s => s.trim())
		.filter(Boolean);
}

onMounted(async () => {
	await store.load();
	loadLocal();
});
</script>

<style scoped>
textarea { width: 100%; padding: 8px; border: 1px solid var(--c-border); border-radius: 6px; font-family: ui-monospace, Consolas, monospace; }
</style>


