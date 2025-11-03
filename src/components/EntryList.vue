<template>
	<div class="card">
		<div class="row" style="justify-content: space-between; align-items: center;">
			<h3 style="margin:0;">记录</h3>
			<div class="row">
				<select v-model="filters.month">
					<option v-for="m in monthOptions" :key="m" :value="m">{{ m }}</option>
				</select>
				<button class="btn" @click="reload">刷新</button>
			</div>
		</div>

		<table class="table" style="margin-top:8px;">
			<thead>
				<tr>
					<th>日期</th>
					<th>金额</th>
					<th>类型</th>
					<th>重要性</th>
					<th>tag</th>
					<th>描述</th>
					<th>操作</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="item in items" :key="item.id">
					<td>{{ fmt(item.date) }}</td>
					<td>{{ item.amount?.toFixed?.(2) ?? item.amount }}</td>
					<td>{{ item.type }}</td>
					<td>{{ item.importance }}</td>
					<td>{{ item.tag || '-' }}</td>
					<td>
						<div>{{ item.description }}</div>
						<ul v-if="item.children?.length" class="muted" style="padding-left: 18px; margin: 4px 0 0;">
							<li v-for="(c, idx) in item.children" :key="idx">{{ c.amount }} - {{ c.description }}</li>
						</ul>
					</td>
					<td>
						<button class="btn" @click="remove(item)">删除</button>
					</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import dayjs from 'dayjs';
import { useEntriesStore } from '../stores/entriesStore';

const entries = useEntriesStore();
const items = computed(() => entries.items);
const filters = entries.filters;

const monthOptions = Array.from({ length: 18 }).map((_, i) => dayjs().subtract(i, 'month').format('YYYY-MM'));

function fmt(d) { return dayjs(d).format('YYYY-MM-DD'); }

function reload() { entries.load({ month: filters.month }); }

async function remove(item) {
	if (confirm('确定要删除这条记录吗？')) {
		await entries.remove(item.id);
	}
}

onMounted(() => reload());
</script>


