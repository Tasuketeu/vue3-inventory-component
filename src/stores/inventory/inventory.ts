import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import type { InventoryItem } from '@/types/inventory/inventory';

const STORAGE_KEY = 'project-inventory';

export const useInventoryStore = defineStore('inventory', () => {
	// State
	const items = ref<InventoryItem[]>([]);

	// localStorage
	const loadFromStorage = () => {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored) {
			items.value = JSON.parse(stored);
		}
	};

	const saveToStorage = () => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value));
	};

	// Загрузка предметов
	loadFromStorage();

	// Watch
	watch(items, saveToStorage, { deep: true });

	// Getters
	const totalItems = computed(() => items.value.reduce((total: number, item: InventoryItem) => total + item.quantity, 0));

	const totalWeight = computed(() =>
		items.value.reduce((total: number, item: InventoryItem) => total + item.weight * item.quantity, 0)
	);

	// Actions
	const addItem = (newItem: Omit<InventoryItem, 'quantity'>) => {
		const existingItemIndex = items.value.findIndex((item: InventoryItem) => item.id === newItem.id);

		if (existingItemIndex !== -1) {
			items.value[existingItemIndex].quantity += 1;
		} else {
			items.value.push({
				...newItem,
				quantity: 1,
			});
		}
	};

	const increaseQuantity = (id: number) => {
		const item = items.value.find((item: InventoryItem) => item.id === id);
		if (item) {
			item.quantity += 1;
		}
	};

	const decreaseQuantity = (id: number) => {
		const itemIndex = items.value.findIndex((item: InventoryItem) => item.id === id);
		if (itemIndex !== -1) {
			const item = items.value[itemIndex];
			if (item.quantity > 1) {
				item.quantity -= 1;
			} else {
				items.value.splice(itemIndex, 1);
			}
		}
	};

	const removeItem = (id: number) => {
		const itemIndex = items.value.findIndex((item:InventoryItem) => item.id === id);
		if (itemIndex !== -1) {
			items.value.splice(itemIndex, 1);
		}
	};

	const clearInventory = () => {
		items.value = [];
	};

	return {
		items,
		totalItems,
		totalWeight,
		addItem,
		increaseQuantity,
		decreaseQuantity,
		removeItem,
		clearInventory,
	};
});
