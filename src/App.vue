<template>
    <div>VUE3 TEMPLATE</div>
    <transition>
        <router-view></router-view>
    </transition>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
* {
    margin: 0;
    padding: 0;
}

.v-enter-active,
.v-leave-active {
    transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
    opacity: 0;
}
</style>
