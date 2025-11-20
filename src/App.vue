<template>
    <div>
        <Menu />
        <Controls />
    </div>
</template>

<script>
import Controls from './components/inventoryControls/Controls.vue';
import Menu from './components/menu/Menu.vue';


export default {
    name: 'App',
    data: () => {
        return {}
    },
    components: {
        Menu,
        Controls,
    }
}
</script>

<style scoped>
#header {
    color: red;
}
</style>