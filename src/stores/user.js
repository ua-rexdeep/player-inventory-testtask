import { defineStore } from "pinia";
import { GetInventoryItemDefinition } from "../app/inventoryItems.js";

export const useUserStore = defineStore('user', {
    state: () => ({
        inventory: [],
        userId: 222,
    }),
    actions: {
        setInventoryItems(items) {
            const reduced = items.reduce((accumulator, value) => {
                const itemIndex = accumulator.findIndex(item => item.id == value.id);
                if(itemIndex === -1) accumulator.push(value);
                else accumulator[itemIndex].count += value.count;
                return accumulator;
            }, [])
            this.inventory = reduced;
        },
        setInventoryItemCount(id, count = 1) {
            const itemIndex = this.inventory.findIndex(item => item.id == id);
            if(itemIndex === -1) throw new Error(`No item ${id} in inventory`);
            else if(count <= 0) this.deleteInventoryItem(id);
            else this.inventory[itemIndex].count = count;
        },
        deleteInventoryItem(id) {
            const itemIndex = this.inventory.findIndex(item => item.id == id);
            this.inventory.splice(itemIndex, 1)
        },
        addInventoryItem(id, count) {
            const itemIndex = this.inventory.findIndex(item => item.id == id);
            const definition = GetInventoryItemDefinition(id);
            if(!definition) throw new Error(`No item defined with id ${id}`);
            if(itemIndex === -1) this.inventory.push({
                id,
                count,
                image: definition.image,
                weight: definition.weight,
                label: definition.label,
            })
            else this.setInventoryItemCount(id, this.inventory[itemIndex].count + count);
        }
    },
    getters: {
        totalInventoryWeight(){
            const weight = this.inventory.reduce((accumulator, value) => {
                return accumulator + value.weight * value.count;
            }, 0)
            return Math.floor(weight * 100) / 100;
        },
        totalInventorySize(){
            return this.inventory.reduce((accumulator, value) => {
                return accumulator + value.count;
            }, 0)
        }
    }
})