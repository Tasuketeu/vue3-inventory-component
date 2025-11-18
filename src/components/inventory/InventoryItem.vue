<template>
	<div class="inventory-item">
		<!-- Десктопная версия -->
		<div class="row align-items-center py-2 border-bottom d-none d-md-flex">
			<div class="col-md-1">
				<img
					:src="getIconPath(item.icon)"
					:alt="item.name"
					class="item-icon img-fluid rounded"
				/>
			</div>

			<div class="col-md-4">
				<span class="fw-bold text-truncate d-block">{{ item.name }}</span>
			</div>

			<div class="col-md-2">
				<div class="quantity-controls d-flex align-items-center justify-content-start">
					<button
						class="btn btn-sm btn-outline-secondary"
						@click="decreaseQuantity"
						:disabled="item.quantity <= 1"
					>
						-
					</button>
					<span class="quantity mx-2">{{ item.quantity }}</span>
					<button
						class="btn btn-sm btn-outline-secondary"
						@click="increaseQuantity"
					>
						+
					</button>
				</div>
			</div>

			<div class="col-md-2">
				<span class="item-weight">{{ totalWeight }} кг</span>
			</div>

			<div class="col-md-3">
				<button
					class="btn btn-sm btn-danger"
					@click="removeItem"
				>
					🗑️ Удалить
				</button>
			</div>
		</div>

		<!-- Мобильная версия -->
		<div class="card mb-2 d-md-none">
			<div class="card-body p-3">
				<div class="row align-items-center">
					<div class="col-3">
						<img
							:src="getIconPath(item.icon)"
							:alt="item.name"
							class="item-icon img-fluid rounded"
						/>
					</div>
					<div class="col-6">
						<span class="fw-bold d-block">{{ item.name }}</span>
						<small class="text-muted">Вес: {{ totalWeight }} кг</small>
					</div>
					<div class="col-3 text-end">
						<button
							class="btn btn-sm btn-danger"
							@click="removeItem"
						>
							×
						</button>
					</div>
				</div>

				<div class="row mt-2">
					<div class="col-12">
						<div class="quantity-controls d-flex align-items-center justify-content-center">
							<button
								class="btn btn-sm btn-outline-secondary"
								@click="decreaseQuantity"
								:disabled="item.quantity <= 1"
							>
								-
							</button>
							<span class="quantity mx-3 fw-bold">{{ item.quantity }}</span>
							<button
								class="btn btn-sm btn-outline-secondary"
								@click="increaseQuantity"
							>
								+
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
	import { computed } from 'vue';
	import type { InventoryItem as InventoryItemType } from '@/types';

	interface Props {
		item: InventoryItemType;
	}

	interface Emits {
		(e: 'increase', id: number): void;
		(e: 'decrease', id: number): void;
		(e: 'remove', id: number): void;
	}

	const props = defineProps<Props>();
	const emit = defineEmits<Emits>();

	const getIconPath = (iconName: string) => {
		return new URL(`/src/assets/icons/${iconName}`, import.meta.url).href;
	};

	const totalWeight = computed(() => {
		return (props.item.weight * props.item.quantity).toFixed(2);
	});

	const increaseQuantity = () => {
		emit('increase', props.item.id);
	};

	const decreaseQuantity = () => {
		emit('decrease', props.item.id);
	};

	const removeItem = () => {
		emit('remove', props.item.id);
	};
</script>

<style scoped>
	.inventory-item {
		transition: background-color 0.2s ease;
	}

	.item-icon {
		width: 35px;
		height: 35px;
		object-fit: cover;
	}

	.quantity-controls {
		min-width: 100px;
	}

	.quantity {
		min-width: 30px;
		text-align: center;
	}
</style>
