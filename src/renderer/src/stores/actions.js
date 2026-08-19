import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useActionsStore = defineStore('appActions', () => {
  const windowClose = () => window.api.windowClose()
  const windowMinimize = () => window.api.windowMinimize()
  const windowMaximize = () => window.api.windowMaximize()
  return { windowClose, windowMinimize, windowMaximize }
})
