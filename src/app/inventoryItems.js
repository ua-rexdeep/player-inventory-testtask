const items = {
    water: {
        label: 'Bottle of water',
        image: '/water.png',
        weight: 0.2,
    },
    cola: {
        label: 'Coca-Cola',
        image: '/cola.png',
        weight: 0.1,
    },
    burger: {
        label: 'Burger',
        image: '/burger.png',
        weight: 0.1314,
    }
}

export function GetInventoryItemDefinition(id){
    return items[id];
}

export const InventoryItemIds = Object.keys(items);