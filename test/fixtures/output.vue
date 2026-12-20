<template>
    <button class="button">
        Click
    </button>
</template>

<style>
.button {
    color: #fff;
    margin: 0;
}
</style>

<style lang="scss" scoped>
$size: 12px;

.button {
    padding: $size;

    &:hover {
        opacity: 0.5;
    }
}

:deep(.icon) {
    margin: 0;
}
</style>
