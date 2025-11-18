<template>
	<div id="app">
		<div class="container-fluid py-4">
			<InventoryComponent />
		</div>
	</div>
</template>

<script setup lang="ts">
	import InventoryComponent from '@/components/inventory/InventoryComponent.vue';
</script>

<style>
	#app {
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}
</style>
