<template>
	<div class="card">
		<div class="row" style="justify-content: space-between; align-items: center;">
			<h3 style="margin:0;">月度汇总</h3>
			<div class="row">
				<select v-model="filters.month">
					<option v-for="m in monthOptions" :key="m" :value="m">{{ m }}</option>
				</select>
				<button class="btn" @click="reload">刷新</button>
			</div>
		</div>
		<div class="row" style="margin-top:8px;">
			<div class="col" style="flex:1;">
				<h4>按类型</h4>
				<table class="table">
					<thead><tr><th>类型</th><th>金额</th></tr></thead>
					<tbody>
						<tr v-for="(v, k) in byType" :key="k"><td>{{ k }}</td><td>{{ v.toFixed(2) }}</td></tr>
						<tr><td><strong>合计</strong></td><td><strong>{{ total.toFixed(2) }}</strong></td></tr>
					</tbody>
				</table>
			</div>
			<div class="col" style="flex:1;">
				<h4>按重要性</h4>
				<table class="table">
					<thead><tr><th>重要性</th><th>金额</th></tr></thead>
					<tbody>
						<tr v-for="(v, k) in byImportance" :key="k"><td>{{ k }}</td><td>{{ v.toFixed(2) }}</td></tr>
					</tbody>
				</table>
			</div>
			<div class="col" style="flex:1;">
				<h4>按 tag</h4>
				<table class="table">
					<thead><tr><th>tag</th><th>金额</th></tr></thead>
					<tbody>
						<tr v-for="(v, k) in byTag" :key="k"><td>{{ k || '(无)' }}</td><td>{{ v.toFixed(2) }}</td></tr>
					</tbody>
				</table>
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import dayjs from 'dayjs';
import { useEntriesStore } from '../stores/entriesStore';

const entries = useEntriesStore();
const filters = entries.filters;
const monthOptions = Array.from({ length: 18 }).map((_, i) => dayjs().subtract(i, 'month').format('YYYY-MM'));

function reload() { entries.load({ month: filters.month }); }

const total = computed(() => entries.items.reduce((s, it) => s + (Number(it.amount) || 0), 0));
const byType = computed(() => groupSum(entries.items, 'type'));
const byImportance = computed(() => groupSum(entries.items, 'importance'));
const byTag = computed(() => groupSum(entries.items, 'tag'));

function groupSum(arr, key) {
	return arr.reduce((acc, it) => {
		const k = it[key] || '';
		acc[k] = (acc[k] || 0) + (Number(it.amount) || 0);
		return acc;
	}, {});
}

onMounted(() => reload());
</script>


