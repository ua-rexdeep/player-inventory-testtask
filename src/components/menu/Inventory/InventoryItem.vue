<template>
    <div class="inventoryItem">
        <div class="inventoryItem__image">
            <div class="inventoryItem__image-inner" :style="{ background: `center / contain no-repeat url(${image})` }"></div>
        </div>
        <div class="inventoryItem__label">{{ label }}</div>
        <div class="inventoryItem__count">
            <Button @click="$emit('decreaseCount')">-</Button>
            <span>x{{ count }}</span>
            <Button @click="$emit('increaseCount')">+</Button>
        </div>
        <div class="inventoryItem__weight">
            <Weight :size="16" />
            <div>{{ totalWeight }}</div>
        </div>
        <div class="inventoryItem__delete">
            <Button @click="$emit('delete')">
                <Trash2 :size="20" />
            </Button>
        </div>
    </div>
</template>

<script>
import { Trash2, Weight } from 'lucide-vue';
import Button from '../../shared/Button.vue';

export default {
    name: 'InventoryItem',
    props: ['id', 'label', 'count', 'weight', 'image'],
    emits: ['increaseCount', 'decreaseCount'],
    components: {
        Weight,
        Button,
        Trash2,
    },
    computed: {
        totalWeight() {
            const weight = this.weight * this.count;
            return Math.floor(weight * 100) / 100;
        }
    }
}
</script>

<style
    lang="scss"
    scoped
>
.inventoryItem {
    display: grid;
    grid-template-columns: 1fr 2fr 2fr 1fr 1fr;

    &:hover {
        background: #00000025;
    }

    &__image {
        padding: 0.1em;

        &-inner {
            width: 100%;
            aspect-ratio: 2/1;
            background-color: red;
        }
    }

    &__label,
    &__count,
    &__weight {
        display: flex;
        align-items: center;
        padding: 0.1em 0.2em;
    }

    &__count {
        gap: 0.4em;
        justify-content: space-between;
    }

    &__weight {
        gap: 0.2em;
    }
}
</style>