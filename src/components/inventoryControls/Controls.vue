<template>
    <div class="controls">
        <select @change.prevent="onSelectChanged" v-model="addingItemId">
            <option :value="null">Select to add</option>
            <option v-for="id of ids" :key="id" :value="id">{{ id }}</option>
        </select>
    </div>
</template>

<script>
import { mapActions } from 'pinia';
import { useUserStore } from '../../stores/user.js';
import { InventoryItemIds } from '../../app/inventoryItems.js';

export default {
    name: 'Controls',
    data() {
        return {
            ids: InventoryItemIds,
            addingItemId: null,
        }
    },
    methods: {
        ...mapActions(useUserStore, ['addInventoryItem']),
        onSelectChanged() {
            if (this.addingItemId) {
                this.addInventoryItem(this.addingItemId, 1);
                this.addingItemId = null;
            }
        }
    }
}
</script>

<style
    scoped
    lang="scss"
>
.controls {
    position: absolute;
    transform: translate(3rem, 24rem);

    select {
        width: 24rem;
        padding: 0.3rem;
    }
}
</style>