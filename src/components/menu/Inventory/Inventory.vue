<template>
    <div class="inventory">
        <div class="inventory__title">Inventory</div>
        <div class="inventory__content">
            <InventoryItem v-for="item of inventory" :key="item.id" :id="item.id" :count="item.count" :label="item.label" :weight="item.weight" :image="item.image"
                @increaseCount="setInventoryItemCount(item.id, item.count + 1)" @decreaseCount="setInventoryItemCount(item.id, item.count - 1)" @delete="deleteInventoryItem(item.id)" />
        </div>
        <div class="inventory__footer">
            <div class="inventory__footer-count">
                <Box :size="16" />
                <span>{{ totalInventorySize }}</span>
            </div>
            <div class="inventory__footer-weight">
                <Weight :size="16" />
                <span>{{ totalInventoryWeight }}кг</span>
            </div>
        </div>
    </div>
</template>

<script>
import { Box, Weight } from 'lucide-vue';
import { mapActions, mapState } from 'pinia';
import { useUserStore } from '../../../stores/user.js';
import api from '../../../shared/api/index.js';
import InventoryItem from './InventoryItem.vue';

export default {
    name: 'Inventory',
    components: {
        Box,
        Weight,
        InventoryItem,
    },
    computed: {
        ...mapState(useUserStore, ['inventory', 'totalInventorySize', 'totalInventoryWeight']),
    },
    methods: {
        ...mapActions(useUserStore, ['setInventoryItems', 'setInventoryItemCount', 'deleteInventoryItem'])
    },
    watch: {
        inventory: {
            handler(value) {
                api.user.SaveUserInventory(value);
            },
            deep: true,
        }
    },
    created() {
        api.user.FetchUserInventory().then(this.setInventoryItems)
    }
}
</script>

<style
    lang="scss"
    scoped
>
.inventory {
    display: flex;
    flex-direction: column;
    height: 100%;

    &__title {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0.7em;
        user-select: none;
    }

    &__content {
        height: 100%;
        border-top: 1px solid #222;
        border-bottom: 1px solid #222;
    }

    &__footer {
        display: flex;
        justify-content: space-between;
        padding: 0.2em 0.5em;
        user-select: none;

        &-weight,
        &-count {
            display: flex;
            gap: 0.2em;
            align-items: center;
        }
    }
}
</style>