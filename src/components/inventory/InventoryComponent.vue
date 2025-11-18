<template>
	<div class="inventory-container">
		<div class="card">
			<div class="card-header bg-primary text-white">
				<h2 class="h4 mb-0">🎒 Инвентарь</h2>
			</div>

			<div class="card-body">
				<!-- Десктопный заголовок таблицы -->
				<div class="row fw-bold text-muted mb-2 d-none d-md-flex">
					<div class="col-md-1">Иконка</div>
					<div class="col-md-4">Название</div>
					<div class="col-md-2">Количество</div>
					<div class="col-md-2">Вес</div>
					<div class="col-md-3">Действия</div>
				</div>

				<!-- Список предметов -->
				<div class="items-list">
					<InventoryItem
						v-for="item in items"
						:key="item.id"
						:item="item"
						@increase="increaseQuantity"
						@decrease="decreaseQuantity"
						@remove="removeItem"
					/>

					<!-- Пустой инвентарь -->
					<div
						v-if="items.length === 0"
						class="text-center py-4 text-muted"
					>
						<p class="h5">📦 Инвентарь пуст</p>
						<p class="mb-0">Добавьте предметы, чтобы начать</p>
					</div>
				</div>

				<!-- Статистика -->
				<div class="inventory-stats mt-3 pt-3 border-top">
					<div class="row">
						<div class="col-md-6 mb-2 mb-md-0">
							<strong>Всего предметов:</strong> {{ totalItems }}
						</div>
						<div class="col-md-6"><strong>Общий вес:</strong> {{ formattedTotalWeight }} кг</div>
					</div>
				</div>

				<!-- Форма добавления предмета -->
				<div class="add-item-form mt-4">
					<h5 class="mb-3">➕ Добавить предмет</h5>
					<form @submit.prevent="addNewItem">
						<div class="row g-2 align-items-end">
							<div class="col-md-2 col-6">
								<input
									v-model="newItem.id"
									type="number"
									class="form-control form-control-sm"
									placeholder="ID"
									required
								/>
							</div>
							<div class="col-md-3 col-6">
								<input
									v-model="newItem.name"
									type="text"
									class="form-control form-control-sm"
									placeholder="Название"
									required
								/>
							</div>
							<div class="col-md-2 col-6">
								<select
									v-model="newItem.icon"
									class="form-select form-select-sm"
									required
								>
									<option value="">Иконка</option>
									<option
										v-for="icon in availableIcons"
										:key="icon"
										:value="icon"
									>
										{{ getIconName(icon) }}
									</option>
								</select>
							</div>
							<div class="col-md-2 col-6">
								<input
									v-model.number="newItem.weight"
									type="number"
									step="0.01"
									class="form-control form-control-sm"
									placeholder="Вес"
									required
								/>
							</div>
							<div class="col-md-2 col-12 mt-2 mt-md-0">
								<button
									type="submit"
									class="btn btn-success btn-sm w-100"
								>
									Добавить
								</button>
							</div>
						</div>
					</form>
				</div>

				<!-- Кнопка очистки -->
				<div class="mt-3">
					<button
						@click="clearInventory"
						class="btn btn-outline-danger btn-sm"
						:disabled="!items.length"
					>
						Очистить инвентарь
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
	import { reactive, computed } from 'vue';
	import { storeToRefs } from 'pinia';
	import { useInventoryStore } from '@/stores/inventory/inventory';
	import InventoryItem from './InventoryItem.vue';
	import { availableIcons } from '@/types/inventory/inventory';

	const inventoryStore = useInventoryStore();

	const { items, totalItems, totalWeight } = storeToRefs(inventoryStore);
	const { addItem, increaseQuantity, decreaseQuantity, removeItem, clearInventory } =
		inventoryStore;

	const newItem = reactive({
		id: 0,
		name: '',
		icon: '',
		weight: 0,
	});

	const getIconName = (icon: string): string => {
		return icon
			.replace('.png', '')
			.replace(/([A-Z])/g, ' $1')
			.trim();
	};

	const formattedTotalWeight = computed((): string => {
		if (totalWeight.value === undefined || totalWeight.value === null) {
			return '0.00';
		}
		return totalWeight.value.toFixed(2);
	});

	const addNewItem = () => {
		if (newItem.name && newItem.icon && newItem.weight > 0) {
			addItem({
				id: newItem.id,
				name: newItem.name,
				icon: newItem.icon,
				weight: newItem.weight,
			});

			newItem.id = 0;
			newItem.name = '';
			newItem.icon = '';
			newItem.weight = 0;
		}
	};
</script>

<style scoped>
	.inventory-container {
		max-width: 1200px;
		margin: 0 auto;
	}

	.items-list {
		min-height: 150px;
	}

	.inventory-stats {
		background-color: #f8f9fa;
		padding: 0.75rem;
		border-radius: 0.375rem;
	}
</style>
