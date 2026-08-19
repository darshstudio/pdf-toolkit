<script setup>
import apptitle from './apptitle.vue'
import actions from './actions.vue'
</script>

<template>
  <div class="fixed top-0 left-0 right-0 flex flex-row items-center justify-center">
    <apptitle class="flex-1 flex items-center justify-start text-sm p-2" />
    <actions />
  </div>
</template>
