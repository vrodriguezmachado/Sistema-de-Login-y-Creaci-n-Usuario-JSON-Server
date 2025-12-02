<template>
  <v-container fluid class="pa-0">
    <!-- Encabezado de la Página -->
    <v-sheet 
      class="rounded-xl pa-5 mb-6" 
      :color="isDark ? 'blue-grey-darken-3' : 'grey-lighten-3'" 
      elevation="2"
    >
      <v-row align="center">
        <v-col cols="auto" class="pr-0">
          <v-icon size="50" :color="isDark ? 'green-lighten-2' : 'green-darken-2'">
            mdi-view-dashboard
          </v-icon>
        </v-col>
        <v-col>
          <h1 class="text-h4 font-weight-black" :class="isDark ? 'text-white' : 'text-green-darken-2'">
            Panel de Control
          </h1>
          <p class="text-subtitle-1" :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Bienvenido, Juan. Aquí tienes un resumen de tu información académica.
          </p>
        </v-col>
      </v-row>
    </v-sheet>

    <!-- Resumen Académico Rápido -->
    <v-row>
      <v-col 
        v-for="(item, index) in summaryItems" 
        :key="index" 
        cols="12" sm="6" md="3"
      >
        <v-card 
          :elevation="3" 
          class="rounded-xl pa-4 d-flex align-center"
          :color="isDark ? 'blue-grey-darken-4' : 'white'"
        >
          <v-icon size="40" :color="item.color" class="mr-4">{{ item.icon }}</v-icon>
          <div>
            <div class="text-caption text-uppercase font-weight-bold" :class="isDark ? 'text-grey-lighten-2' : 'text-grey-darken-1'">
              {{ item.title }}
            </div>
            <div class="text-h5 font-weight-black" :class="item.color + '--text'">
              {{ item.value }}
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Contenedor Principal: Tarjetas de Navegación -->
    <v-row class="mt-4">
      <v-col 
        v-for="(card, index) in dashboardCards" 
        :key="index" 
        cols="12" sm="6" md="4"
      >
        <v-card
          @click="nav(card.to)"
          :elevation="4"
          :style="{ background: card.bg }"
          class="rounded-xl overflow-hidden hover-scale transition-all"
        >
          <v-row no-gutters class="pa-5" align="center">
            <v-col cols="8">
              <div class="text-subtitle-1 font-weight-bold" :class="card.titleClass">{{ card.title }}</div>
              <div class="text-caption mt-1" :class="card.subtitleClass || card.titleClass">{{ card.subtitle }}</div>
            </v-col>
            <v-col cols="4" class="text-right">
              <v-icon size="50" :class="card.titleClass">{{ card.icon }}</v-icon>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Sección de Anuncios o Novedades -->
    <v-card 
      class="rounded-xl pa-5 mt-6" 
      :color="isDark ? 'blue-grey-darken-4' : 'white'" 
      elevation="2"
    >
      <h2 class="text-h6 font-weight-bold mb-3">
        <v-icon color="info" class="mr-2">mdi-bullhorn</v-icon>
        Anuncios Importantes
      </h2>
      <v-list class="pa-0" :class="isDark ? 'bg-blue-grey-darken-4' : 'bg-white'">
        <v-list-item
          v-for="(announcement, i) in announcements"
          :key="i"
          class="rounded-lg mb-2"
          :class="isDark ? 'bg-blue-grey-darken-3' : 'bg-grey-lighten-5'"
          link
        >
          <v-list-item-title class="font-weight-medium">{{ announcement.title }}</v-list-item-title>
          <v-list-item-subtitle class="text-caption mt-1">
            {{ announcement.date }} - {{ announcement.detail }}
          </v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-card>
    
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()
const router = useRouter()

const summaryItems = [
  { title: 'Promedio General', value: '4.1', icon: 'mdi-star-four-points', color: 'green' },
  { title: 'Materias Inscritas', value: '6', icon: 'mdi-book-open-variant', color: 'blue' },
  { title: 'Tareas Pendientes', value: '2', icon: 'mdi-clipboard-list', color: 'orange' },
  { title: 'Próxima Evaluación', value: '15/05', icon: 'mdi-calendar', color: 'red' },
]

const announcements = [
  { title: 'Inicio de inscripciones a electivos', date: '01/05/2025', detail: 'Periodo de elección de materias electivas.' },
  { title: 'Reunión de Padres y Apoderados', date: '10/05/2025', detail: 'Información sobre el segundo trimestre.' },
]

const dashboardCards = [
  { 
    title: 'Mis Materias', 
    subtitle: 'Revisa horarios, profesores y recursos.', 
    icon: 'mdi-book-multiple', 
    to: '/dashboard/materias', 
    bg: 'linear-gradient(135deg, #007bff, #00c9ff)', 
    titleClass: 'text-white' 
  },
  { 
    title: 'Mis Notas', 
    subtitle: 'Consulta el detalle y promedio de tus calificaciones.', 
    icon: 'mdi-chart-bar', 
    to: '/dashboard/notas', 
    bg: 'linear-gradient(135deg, #ff416c, #ff4b2b)', 
    titleClass: 'text-white' 
  },
  { 
    title: 'Estadísticas', 
    subtitle: 'Análisis de rendimiento y progreso histórico.', 
    icon: 'mdi-chart-line', 
    to: '/dashboard/estadisticas', 
    bg: 'linear-gradient(135deg, #4ef937, #98ff8e)', 
    titleClass: 'text-grey-darken-4' 
  },
  { 
    title: 'Calendario Escolar', 
    subtitle: 'Fechas importantes y próximos eventos.', 
    icon: 'mdi-calendar-month', 
    to: '/dashboard/calendario', 
    bg: 'linear-gradient(135deg, #8e2de2, #4a00e0)', 
    titleClass: 'text-white' 
  },
  { 
    title: 'Opciones', 
    subtitle: 'Preferencias de la plataforma.', 
    icon: 'mdi-cog', 
    to: '/dashboard/opciones', 
    bg: 'linear-gradient(135deg, #ffd700, #ff8c00)', 
    titleClass: 'text-grey-darken-4' 
  },
  { 
    title: 'Recursos Digitales', 
    subtitle: 'Acceso a biblioteca y material de estudio.', 
    icon: 'mdi-folder-open', 
    to: '/dashboard/recursos', 
    bg: 'linear-gradient(135deg, #00ffff, #1affff)', 
    titleClass: 'text-grey-darken-4' 
  },
]

const nav = (link) => {
  // si la ruta existe, navegamos; sino, no hacemos nada (por ahora)
  try { router.push(link) } catch { /* ignore */ }
}
</script>

<style scoped>
.hover-scale {
  cursor: pointer;
  transform: scale(1.0);
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}

.hover-scale:hover {
  transform: scale(1.03);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.text-white {
  color: white !important;
}

.text-grey-darken-4 {
  color: #212121 !important; 
}
</style>
