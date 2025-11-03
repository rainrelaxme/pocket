<template>
	<form class="card" @submit.prevent="onSubmit">
		<div class="row">
			<div class="col" style="min-width: 160px;">
				<label>金额</label>
				<input ref="amountInput" v-model.number="form.amount" type="number" step="0.01" min="0" required placeholder="0.00" />
			</div>
			<div class="col" style="min-width: 160px;">
				<label>类型</label>
				<select v-model="form.type">
					<option v-for="t in types" :key="t" :value="t">{{ t }}</option>
				</select>
			</div>
			<div class="col" style="min-width: 200px;">
				<label>重要性</label>
				<select v-model="form.importance">
					<option v-for="i in importances" :key="i" :value="i">{{ i }}</option>
				</select>
			</div>
			<div class="col" style="min-width: 200px;">
				<label>tag</label>
				<select v-model="form.tag">
					<option value="">(无)</option>
					<option v-for="t in tags" :key="t" :value="t">{{ t }}</option>
				</select>
			</div>
		</div>

		<div class="col" style="margin-top:8px;">
			<label>描述</label>
			<input v-model.trim="form.description" type="text" placeholder="例如：地铁/午饭/话费等" />
		</div>

		<div class="row" style="align-items:center; margin-top:8px;">
			<label class="row" style="align-items:center; gap:6px;">
				<input type="checkbox" v-model="form.hasChildren" /> 有子项
			</label>
			<label class="row" style="align-items:center; gap:6px;">
				<input type="checkbox" v-model="continueAdding" /> 连续输入
			</label>
			<div class="muted" v-if="form.hasChildren">子项金额之和可与主金额不同</div>
		</div>

		<div v-if="form.hasChildren" class="col" style="margin-top:8px; gap:8px;">
			<div class="row" v-for="(c, idx) in form.children" :key="idx" style="align-items:end;">
				<div class="col" style="min-width: 140px;">
					<label>子项金额</label>
					<input v-model.number="c.amount" type="number" step="0.01" min="0" placeholder="0.00" />
				</div>
				<div class="col" style="flex:1;">
					<label>子项描述</label>
					<input v-model.trim="c.description" type="text" placeholder="如：午饭-饮料" />
				</div>
				<button type="button" class="btn" @click="removeChild(idx)">删除</button>
			</div>
			<button type="button" class="btn ghost" @click="addChild">+ 添加子项</button>
		</div>

		<div class="row" style="margin-top:12px;">
			<button class="btn primary" type="submit" :disabled="submitting">{{ submitting ? '提交中...' : '保存' }}</button>
			<button class="btn" type="button" @click="resetForm">重置</button>
		</div>
	</form>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useConfigStore } from '../stores/configStore';
import { useEntriesStore } from '../stores/entriesStore';

const config = useConfigStore();
const entries = useEntriesStore();

const amountInput = ref(null);
const submitting = ref(false);
const continueAdding = ref(true);

const types = computed(() => config.types);
const importances = computed(() => config.importances);
const tags = computed(() => config.tags);

const blank = () => ({
	amount: null,
	type: types.value[0] || '',
	importance: importances.value[0] || '',
	tag: '',
	description: '',
	hasChildren: false,
	children: []
});
const form = ref(blank());

watch(
	() => [types.value, importances.value].map(JSON.stringify),
	() => { if (!form.value.type) form.value.type = types.value[0] || ''; if (!form.value.importance) form.value.importance = importances.value[0] || ''; }
);

function addChild() { form.value.children.push({ amount: null, description: '' }); }
function removeChild(idx) { form.value.children.splice(idx, 1); }

function resetForm() {
	const keep = continueAdding.value;
	form.value = blank();
	if (keep) {
		// 若连续输入，重置后立刻聚焦金额框
		onMountedFocus();
	}
}

async function onSubmit() {
	if (!form.value.amount || form.value.amount <= 0) return;
	submitting.value = true;
	try {
		const payload = { ...form.value, date: new Date().toISOString() };
		await entries.add(payload);
		if (continueAdding.value) {
			const currentType = form.value.type;
			const currentImportance = form.value.importance;
			form.value = blank();
			form.value.type = currentType;
			form.value.importance = currentImportance;
			form.value.tag = '';
			form.value.description = '';
			onMountedFocus();
		} else {
			resetForm();
		}
	} finally {
		submitting.value = false;
	}
}

function onMountedFocus() {
	requestAnimationFrame(() => {
		amountInput.value?.focus();
		amountInput.value?.select?.();
	});
}

onMounted(() => {
	if (!config.types?.length) config.load();
	onMountedFocus();
});
</script>

<style scoped>
form { display: flex; flex-direction: column; gap: 8px; }
label { font-size: 12px; color: #374151; }
input, select { padding: 8px; border: 1px solid var(--c-border); border-radius: 6px; width: 100%; }
</style>


