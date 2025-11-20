<template>
    <div class="button" @click="$emit('click')">
        <slot />
    </div>
</template>

<script>
export default {
    name: 'Button',
    emits: ['click']
}
</script>

<style
    scoped
    lang="scss"
>
.button {
    border: 1px solid #494545;
    background: #222;
    padding: 0.3em 0.8em;
    cursor: pointer;
    user-select: none;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background: #383737;
        border: 1px solid #635959;
    }

    &:active {
        background: #4e4c4c;
        border: 1px solid #776969;
    }
}
</style>