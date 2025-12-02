import { computed } from 'vue'
import { useTheme as vuetifyUseTheme } from 'vuetify' 

export function useTheme() {
  const theme = vuetifyUseTheme() 

  const isDark = computed(() => theme.global.current.value.dark)

  const toggleTheme = () => {
    theme.global.name.value = isDark.value ? 'light' : 'dark'
  }

  return {
    isDark,
    toggleTheme,
  }
}