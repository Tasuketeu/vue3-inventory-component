export interface InventoryItem {
	id: number;
	name: string;
	icon: string;
	weight: number;
	quantity: number;
}
export interface InventoryState {
	items: InventoryItem[];
}

export const availableIcons = ['pumpkin.png', 'scream.png', 'watermelon.png'] as const;

export type AvailableIcon = typeof availableIcons[number];