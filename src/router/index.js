import { createRouter, createWebHistory } from 'vue-router';

const EntryPage = () => import('../pages/EntryPage.vue');
const ListPage = () => import('../pages/ListPage.vue');
const SummaryPage = () => import('../pages/SummaryPage.vue');
const ConfigPage = () => import('../pages/ConfigPage.vue');

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{ path: '/', component: EntryPage },
		{ path: '/list', component: ListPage },
		{ path: '/summary', component: SummaryPage },
		{ path: '/config', component: ConfigPage }
	]
});

export default router;


