<script setup>
import titlebar from './components/titlebar/titlebar.vue'
</script>

<template>
  <titlebar />
  <div class="100vh 100vw p-2 pt-8 mainApp">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <div>
          <component :is="Component" />
        </div>
      </Transition>
    </RouterView>
  </div>
</template>
