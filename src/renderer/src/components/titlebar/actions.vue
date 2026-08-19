<script setup>
import { X, Maximize2, Minus } from 'lucide-vue-next'
import { useActionsStore } from '../../stores/actions'

const actionsStore = useActionsStore()
</script>

<template>
  <div class="flex gap-1 p-2">
    <button @click.prevent="actionsStore.windowMinimize">
      <Minus :size="12" />
    </button>
    <!--button @click.prevent="actionsStore.windowMaximize">
      <Maximize2 :size="12" />
    </button-->
    <button @click.prevent="actionsStore.windowClose" class="close-button">
      <X :size="12" />
    </button>
  </div>
</template>

<style scoped>
button {
  cursor: pointer;
  height: 20px;
  width: 20px;
  background-color: #ddd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  &.close-button {
    background-color: crimson;
    color: white;
  }
}
</style>
