<template>
    <div class="menu">
        <Inventory />
    </div>
</template>

<script>
import Inventory from './Inventory/Inventory.vue';

export default {
    name: 'Menu',
    components: {
        Inventory,
    }
}
</script>

<style
    scoped
    lang="scss"
>
.menu {
    position: absolute;
    transform: translate(3rem, 4rem);
    width: 24rem;
    height: 18rem;
    background: #333;
    border-radius: 0.5rem;
    box-shadow: 0px 0px 4px 1px rgb(0, 0, 0);
}
</style>