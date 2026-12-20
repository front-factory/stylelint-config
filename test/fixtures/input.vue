<template>
    <button class="button">
        Click
    </button>
</template>

<style>
.button{color:#FFFFFF;margin:0px}
</style>

<style lang="scss" scoped>
$size:12px;
.button{padding:$size;&:hover{opacity:.5}}
:deep(.icon){margin:0}
</style>
