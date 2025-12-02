<template>
  <v-container fluid class="pa-0">
    <v-sheet 
      class="rounded-xl pa-5 mb-6" 
      :color="isDark ? 'blue-grey-darken-3' : 'grey-lighten-3'" 
      elevation="2"
    >
      <v-row align="center">
        <v-col cols="auto" class="pr-0">
          <v-icon size="50" :color="isDark ? 'blue-lighten-2' : 'blue-darken-2'">
            mdi-cog-outline
          </v-icon>
        </v-col>
        <v-col>
          <h1 class="text-h4 font-weight-black" :class="isDark ? 'text-white' : 'text-blue-darken-2'">
            Configuración y Opciones
          </h1>
          <p class="text-subtitle-1" :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Personaliza la aplicación a tu gusto.
          </p>
        </v-col>
      </v-row>
    </v-sheet>

    <v-row>
      <v-col cols="12" md="6">
        <h2 class="text-h5 font-weight-bold mb-4">Apariencia</h2>
        
        <v-card class="rounded-xl mb-4 pa-4" elevation="4">
          <v-card-title class="d-flex align-center pa-2">
            <v-icon class="mr-3" color="yellow-darken-2">mdi-theme-light-dark</v-icon>
            <span class="text-subtitle-1 font-weight-bold">Modo de Visualización</span>
          </v-card-title>
          <v-card-text>
            <p class="text-caption text-medium-emphasis mb-4">
              Cambia entre el modo claro 🌞 y el modo oscuro 🌙.
            </p>
            <v-btn-toggle
              v-model="isDarkLocal"
              @update:model-value="toggleThemeAndSave"
              mandatory
              color="primary"
              variant="outlined"
              density="comfortable"
              class="w-100"
            >
              <v-btn :value="false" class="flex-grow-1">
                <v-icon start>mdi-white-balance-sunny</v-icon>
                Claro
              </v-btn>
              <v-btn :value="true" class="flex-grow-1">
                <v-icon start>mdi-moon-waning-crescent</v-icon>
                Oscuro
              </v-btn>
            </v-btn-toggle>
          </v-card-text>
        </v-card>

        <v-card class="rounded-xl pa-4" elevation="4">
          <v-card-title class="d-flex align-center pa-2">
            <v-icon class="mr-3" color="deep-purple-accent-3">mdi-format-size</v-icon>
            <span class="text-subtitle-1 font-weight-bold">Tamaño de Letra</span>
          </v-card-title>
          <v-card-text>
            <p class="text-caption text-medium-emphasis mb-4">
              Ajusta el tamaño del texto para leer más cómodamente.
            </p>
            <v-slider
              v-model="fontSize"
              :min="0"
              :max="2"
              :step="1"
              :ticks="fontSizeOptions"
              show-ticks
              thumb-label="always"
              track-color="blue-grey-lighten-3"
              color="primary"
            >
              <template v-slot:thumb-label="{ modelValue }">
                {{ fontSizeOptions[modelValue] }}
              </template>
            </v-slider>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <h2 class="text-h5 font-weight-bold mb-4">Mi Cuenta y Privacidad</h2>

        <v-card class="rounded-xl mb-4 pa-4" elevation="4">
          <v-card-title class="d-flex align-center pa-2">
            <v-icon class="mr-3" color="teal-accent-4">mdi-account-circle</v-icon>
            <span class="text-subtitle-1 font-weight-bold">Mi Avatar</span>
          </v-card-title>
          <v-card-text class="d-flex flex-column align-center">
            <v-avatar size="96" class="mb-4" color="grey-lighten-2">
              <v-icon size="80" :color="selectedAvatarColor">
                {{ selectedAvatarIcon }}
              </v-icon>
            </v-avatar>
            
            <p class="text-caption text-medium-emphasis mb-4">
              Elige un ícono que te represente en la app.
            </p>

            <v-row dense class="w-100">
              <v-col cols="12">
                <v-select
                  v-model="selectedAvatarIcon"
                  :items="avatarIcons"
                  label="Selecciona un Ícono"
                  prepend-inner-icon="mdi-face-recognition"
                  variant="outlined"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12">
                <v-select
                  v-model="selectedAvatarColor"
                  :items="avatarColors"
                  item-title="name"
                  item-value="value"
                  label="Selecciona un Color"
                  prepend-inner-icon="mdi-palette"
                  variant="outlined"
                  hide-details
                >
                  <template v-slot:selection="{ item }">
                      <v-chip :color="item.value" size="small">{{ item.title }}</v-chip>
                  </template>
                  <template v-slot:item="{ item, props }">
                      <v-list-item v-bind="props">
                          <template v-slot:prepend>
                              <v-chip :color="item.value" size="small" class="mr-2"></v-chip>
                          </template>
                      </v-list-item>
                  </template>
                </v-select>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <v-card class="rounded-xl pa-4" elevation="4">
          <v-card-title class="d-flex align-center pa-2">
            <v-icon class="mr-3" color="pink-accent-3">mdi-bell-outline</v-icon>
            <span class="text-subtitle-1 font-weight-bold">Avisos y Recordatorios</span>
          </v-card-title>
          <v-card-text>
            <p class="text-caption text-medium-emphasis mb-4">
              Controla cuándo quieres recibir avisos de notas o tareas.
            </p>

            <v-switch
              v-model="notificationsEnabled"
              color="pink-accent-3"
              hide-details
              label="Recibir notificaciones de notas nuevas"
              prepend-icon="mdi-clipboard-list-outline"
              density="compact"
            ></v-switch>
            <v-switch
              v-model="dailyReminders"
              color="pink-accent-3"
              hide-details
              label="Recordatorios diarios de tareas"
              prepend-icon="mdi-calendar-clock"
              density="compact"
            ></v-switch>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    
    <v-snackbar
      v-model="snackbar"
      :timeout="3000"
      color="success"
      location="bottom right"
    >
      <div class="d-flex align-center">
        <v-icon class="mr-2">mdi-check-circle</v-icon>
        Configuración guardada.
      </div>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()

const isDarkLocal = ref(isDark.value) 


const fontSize = ref(1) 
const fontSizeOptions = {
  0: 'Pequeño',
  1: 'Normal',
  2: 'Grande'
}

const avatarIcons = [
  'mdi-robot', 'mdi-dog', 'mdi-cat', 'mdi-star-face', 
  'mdi-crown', 'mdi-puzzle', 'mdi-rocket-launch-outline', 'mdi-ghost'
]
const avatarColors = [
  { name: 'Azul', value: 'blue' },
  { name: 'Verde', value: 'green' },
  { name: 'Naranja', value: 'orange' },
  { name: 'Rojo', value: 'red' },
  { name: 'Púrpura', value: 'purple' },
]

const selectedAvatarIcon = ref(avatarIcons[0])
const selectedAvatarColor = ref(avatarColors[0].value)


const notificationsEnabled = ref(true)
const dailyReminders = ref(false)


const snackbar = ref(false)

const loadSettings = () => {
  try {
    isDarkLocal.value = isDark.value
    
    const savedFontSize = localStorage.getItem('appFontSize')
    if (savedFontSize !== null) {
      fontSize.value = parseInt(savedFontSize)
      applyFontSizeClass(fontSize.value)
    }

    const savedIcon = localStorage.getItem('avatarIcon')
    if (savedIcon) selectedAvatarIcon.value = savedIcon
    const savedColor = localStorage.getItem('avatarColor')
    if (savedColor) selectedAvatarColor.value = savedColor
    
    const savedNotifications = localStorage.getItem('notificationsEnabled')
    notificationsEnabled.value = savedNotifications === 'true'
    const savedReminders = localStorage.getItem('dailyReminders')
    dailyReminders.value = savedReminders === 'true'

  } catch (e) {
    console.warn("No se pudo cargar la configuración de localStorage", e)
  }
}

const applyFontSizeClass = (size) => {
  const html = document.documentElement
  html.classList.remove('font-small', 'font-normal', 'font-large')
  if (size === 0) html.classList.add('font-small')
  else if (size === 2) html.classList.add('font-large')
  else html.classList.add('font-normal')
}

const toggleThemeAndSave = (newVal) => {
  if (newVal !== isDark.value) {
    toggleTheme()
  }
  snackbar.value = true
}

const saveSetting = (key, value) => {
  try {
    localStorage.setItem(key, value.toString())
    snackbar.value = true
  } catch (e) {
    console.error(`Error al guardar ${key}:`, e)
  }
}


watch(isDark, (newVal) => {
  isDarkLocal.value = newVal
})

watch(fontSize, (newVal) => {
  saveSetting('appFontSize', newVal)
  applyFontSizeClass(newVal)
})

watch(selectedAvatarIcon, (newVal) => {
  saveSetting('avatarIcon', newVal)
})
watch(selectedAvatarColor, (newVal) => {
  saveSetting('avatarColor', newVal)
})

watch(notificationsEnabled, (newVal) => {
  saveSetting('notificationsEnabled', newVal)
})
watch(dailyReminders, (newVal) => {
  saveSetting('dailyReminders', newVal)
})

onMounted(() => {
  loadSettings()
})
</script>

<style scoped>
.v-card {
  transition: transform 0.3s, box-shadow 0.3s;
}
.v-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15) !important;
}

</style>
