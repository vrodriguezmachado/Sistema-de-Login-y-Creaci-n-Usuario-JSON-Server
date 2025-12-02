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
          <v-icon size="50" :color="isDark ? 'blue-lighten-2' : 'blue-darken-2'">
            mdi-book-open-variant
          </v-icon>
        </v-col>
        <v-col>
          <h1 class="text-h4 font-weight-black" :class="isDark ? 'text-white' : 'text-blue-darken-2'">
            Mis Materias
          </h1>
          <p class="text-subtitle-1" :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Lista de materias inscritas para el periodo actual.
          </p>
        </v-col>
      </v-row>
    </v-sheet>

    <!-- Tarjetas de Materias -->
    <v-row>
      <v-col 
        v-for="(materia, index) in materias" 
        :key="index" 
        cols="12" sm="6" md="4"
      >
        <v-card
          :color="getCardColor(materia.category, isDark)"
          class="rounded-xl pa-5 elevation-4 card-zoom"
          @click="showMateriaDetail(materia)"
        >
          <div class="d-flex justify-space-between align-start">
            <!-- Icono y Título de la Materia -->
            <div>
              <v-icon size="45" class="mb-3">{{ materia.icon }}</v-icon>
              <h2 class="text-h6 font-weight-bold mb-1">{{ materia.name }}</h2>
              <p class="text-subtitle-2 font-weight-medium mb-2">
                Prof. {{ materia.teacher }}
              </p>
            </div>
            
            <!-- Etiqueta de la Categoría -->
            <v-chip 
              label 
              size="small"
              class="font-weight-bold text-uppercase"
              :color="getChipColor(materia.category)"
            >
              {{ materia.category }}
            </v-chip>
          </div>

          <v-divider class="my-3"></v-divider>

          <!-- Detalles Rápidos -->
          <v-row dense>
            <v-col cols="12" class="d-flex align-center">
              <v-icon size="18" start>mdi-clock-outline</v-icon>
              <span class="text-caption font-weight-medium">Horario: {{ materia.schedule }}</span>
            </v-col>
            <v-col cols="12" class="d-flex align-center">
              <v-icon size="18" start>mdi-chart-line</v-icon>
              <span class="text-caption font-weight-medium">Promedio: 
                <span class="font-weight-bold" :style="{ color: getGradeColor(materia.average) }">
                  {{ materia.average.toFixed(1) }}
                </span>
              </span>
            </v-col>
            <v-col cols="12" class="d-flex align-center">
              <v-icon size="18" start>mdi-calendar-check</v-icon>
              <span class="text-caption font-weight-medium">Tareas: {{ materia.tasks }} pendientes</span>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Modal de Detalle -->
    <v-dialog v-model="dialog" max-width="600">
      <v-card class="rounded-xl pa-6" :color="isDark ? 'blue-grey-darken-4' : 'white'">
        <v-card-title class="text-h5 font-weight-bold mb-3">
          {{ selectedMateria?.name }}
        </v-card-title>
        
        <v-card-text class="pa-0">
          <!-- Detalles Principales de la Materia -->
          <div :class="isDark ? 'text-grey-lighten-2' : 'text-grey-darken-3'">
            
            <!-- Profesor -->
            <div class="d-flex align-center text-subtitle-1 mb-2">
              <v-icon start color="primary">mdi-account-tie</v-icon>
              <span class="font-weight-bold mr-1">Profesor:</span> 
              <span>{{ selectedMateria?.teacher }}</span>
            </div>

            <!-- Horario -->
            <div class="d-flex align-center text-subtitle-1 mb-2">
              <v-icon start color="success">mdi-calendar-clock</v-icon>
              <span class="font-weight-bold mr-1">Horario:</span> 
              <span>{{ selectedMateria?.schedule }}</span>
            </div>

            <v-divider class="my-4"></v-divider>

            <!-- Categoría y Descripción -->
            <div class="text-subtitle-1 mb-2">
               <v-icon start color="info">mdi-tag-multiple</v-icon>
               <span class="font-weight-bold mr-1">Categoría:</span> 
               <v-chip 
                 size="small"
                 class="font-weight-bold text-uppercase"
                 :color="getChipColor(selectedMateria?.category)"
               >
                 {{ selectedMateria?.category }}
               </v-chip>
            </div>

            <p class="text-body-1 mt-4">
               <v-icon start color="orange-darken-2">mdi-text-box-outline</v-icon>
               <span class="font-weight-bold">Descripción:</span> 
               <br>
               Esta materia se enfoca en el desarrollo de habilidades en el área de {{ selectedMateria?.category }}. Aquí se pueden añadir más detalles como el temario, enlaces a recursos, foros, etc.
            </p>
          </div>

          <!-- Alerta de Promedio y Tareas -->
          <v-alert
            type="info"
            variant="tonal"
            class="mt-6 pa-3 rounded-lg"
          >
            <div class="d-flex align-center justify-space-between">
              <div>
                <span class="font-weight-bold mr-2">Promedio actual:</span>
                <span class="text-h6 font-weight-black" :style="{ color: getGradeColor(selectedMateria?.average) }">
                  {{ selectedMateria?.average.toFixed(1) }}
                </span>
              </div>
              <div>
                <span class="font-weight-bold mr-2">Tareas:</span>
                <span class="text-h6 font-weight-black text-info">
                  {{ selectedMateria?.tasks }}
                </span> pendientes
              </div>
            </div>
          </v-alert>

        </v-card-text>
        
        <v-card-actions class="mt-4 pa-0">
          <v-spacer></v-spacer>
          <v-btn color="primary" variant="flat" @click="dialog = false" class="px-5">
            Entendido
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()

const dialog = ref(false)
const selectedMateria = ref(null)

const materias = ref([
  { 
    name: 'Matemáticas', 
    teacher: 'Carlos Gómez', 
    schedule: 'Lun, Mié, Vie (10:00 - 11:30)', 
    average: 4.2, 
    tasks: 1,
    icon: 'mdi-calculator-variant', 
    category: 'Ciencias',
  },
  { 
    name: 'Lenguaje y Literatura', 
    teacher: 'Ana María Torres', 
    schedule: 'Mar, Jue (08:30 - 10:00)', 
    average: 3.4, 
    tasks: 2,
    icon: 'mdi-feather', 
    category: 'Humanidades',
  },
  { 
    name: 'Ciencias Naturales', 
    teacher: 'Elena Ríos', 
    schedule: 'Lun, Jue (11:30 - 13:00)', 
    average: 4.8, 
    tasks: 0,
    icon: 'mdi-dna', 
    category: 'Ciencias',
  },
  { 
    name: 'Historia', 
    teacher: 'Javier Soto', 
    schedule: 'Mié, Vie (14:00 - 15:30)', 
    average: 3.9, 
    tasks: 1,
    icon: 'mdi-gavel', 
    category: 'Humanidades',
  },
  { 
    name: 'Educación Física', 
    teacher: 'Marta López', 
    schedule: 'Mar (16:00 - 17:30)', 
    average: 4.9, 
    tasks: 0,
    icon: 'mdi-soccer', 
    category: 'Deportes',
  },
  { 
    name: 'Inglés Avanzado', 
    teacher: 'Patricia Muñoz', 
    schedule: 'Vie (08:30 - 10:00)', 
    average: 3.7, 
    tasks: 1,
    icon: 'mdi-web', 
    category: 'Idiomas',
  },
]);

const getCardColor = (category, isDark) => {
  const colors = {
    Claro: {
      Ciencias: 'light-blue-lighten-4',   
      Humanidades: 'deep-orange-lighten-4', 
      Deportes: 'green-lighten-4',        
      Idiomas: 'purple-lighten-4',        
      Tecnología: 'indigo-lighten-4',     
      Default: 'grey-lighten-4',
    },
    Oscuro: {
      Ciencias: 'light-blue-darken-3',   
      Humanidades: 'deep-orange-darken-3', 
      Deportes: 'green-darken-3',        
      Idiomas: 'purple-darken-3',         
      Tecnología: 'indigo-darken-3',      
      Default: 'blue-grey-darken-3',
    }
  };
  
  const mode = isDark ? 'Oscuro' : 'Claro';
  return colors[mode][category] || colors[mode]['Default'];
};

const getChipColor = (category) => {
  switch (category) {
    case 'Ciencias': return 'light-blue';
    case 'Humanidades': return 'deep-orange';
    case 'Deportes': return 'green';
    case 'Idiomas': return 'purple';
    default: return 'grey';
  }
}

const getGradeColor = (average) => {
  if (average >= 4.5) return '#28a745'; 
  if (average >= 3.0) return '#ffc107'; 
  return '#dc3545'; 
};

const showMateriaDetail = (materia) => {
  selectedMateria.value = materia
  dialog.value = true
}
</script>

<style scoped>
.card-zoom {
  cursor: pointer;
  transform: scale(1.0);
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}

.card-zoom:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15) !important;
}

.v-card {
  color: inherit; 
}
</style>