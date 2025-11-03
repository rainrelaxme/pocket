<template>
	<div class="app">
		<header class="app-header">
			<h1>Pocket 记账</h1>
			<nav class="nav">
				<RouterLink to="/">记一笔</RouterLink>
				<RouterLink to="/list">记录列表</RouterLink>
				<RouterLink to="/summary">月度汇总</RouterLink>
				<RouterLink to="/config">配置</RouterLink>
			</nav>
		</header>
		<main class="app-main">
			<RouterView />
		</main>
	</div>
</template>

<script setup>
</script>

<style scoped>
.app {
	max-width: 1080px;
	margin: 0 auto;
	padding: 16px;
}
.app-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	margin-bottom: 12px;
}
.nav {
	display: flex;
	gap: 12px;
	flex-wrap: wrap;
}
.nav a {
	text-decoration: none;
	padding: 6px 10px;
	border-radius: 6px;
	border: 1px solid var(--c-border, #ddd);
}
.nav a.router-link-active {
	background: #eef6ff;
	border-color: #8ec5ff;
}
.app-main { margin-top: 8px; }
</style>


