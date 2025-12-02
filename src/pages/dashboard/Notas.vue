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
          <v-icon size="50" :color="isDark ? 'orange-lighten-2' : 'orange-darken-2'">
            mdi-chart-bar
          </v-icon>
        </v-col>
        <v-col>
          <h1 class="text-h4 font-weight-black" :class="isDark ? 'text-white' : 'text-orange-darken-2'">
            Mis Calificaciones
          </h1>
          <p class="text-subtitle-1" :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Haz clic en cada materia para ver el detalle de todas tus notas.
          </p>
        </v-col>
      </v-row>
    </v-sheet>
    
    <!-- Contenedor de Notas Expansibles (Accordion) -->
    <v-expansion-panels variant="popout" class="rounded-xl">
      <v-expansion-panel
        v-for="(materia, index) in notasPorMateria"
        :key="index"
        :color="getPanelColor(materia.category, isDark)"
        class="mb-3 rounded-xl elevation-3"
      >
        <!-- Encabezado de la Materia -->
        <v-expansion-panel-title class="font-weight-bold py-4">
          <v-row no-gutters align="center">
            <!-- Ícono y Nombre de la Materia -->
            <v-col cols="8" sm="6" class="d-flex align-center">
              <v-icon start class="mr-3">{{ materia.icon }}</v-icon>
              <span class="text-h6">{{ materia.name }}</span>
            </v-col>

            <!-- Promedio Actual y Profesor -->
            <v-col cols="4" sm="6" class="text-right d-none d-sm-flex justify-end align-center">
              <div class="d-flex flex-column text-right">
                <span class="text-caption text-uppercase font-weight-bold mr-2" 
                      :class="isDark ? 'text-grey-lighten-2' : 'text-blue-grey-darken-1'">
                  Promedio
                </span>
                <span class="text-h6 font-weight-black" 
                      :style="{ color: getGradeColor(materia.average) }">
                  {{ materia.average.toFixed(1) }}
                </span>
              </div>
            </v-col>
          </v-row>
        </v-expansion-panel-title>

        <!-- Contenido Detallado de Notas -->
        <v-expansion-panel-text>
          <v-divider class="mb-3"></v-divider>
          
          <h3 class="text-subtitle-1 font-weight-bold mb-3">Detalle de Evaluaciones:</h3>
          
          <v-list class="pa-0">
            <v-list-item
              v-for="(nota, i) in materia.grades"
              :key="i"
              class="rounded-lg mb-2"
              :class="isDark ? 'bg-blue-grey-darken-4' : 'bg-grey-lighten-5'"
            >
              <v-list-item-title class="font-weight-bold">
                {{ nota.description }}
              </v-list-item-title>
              
              <v-list-item-subtitle class="mt-1">
                Fecha: {{ nota.date }} | Ponderación: {{ nota.weight * 100 }}%
              </v-list-item-subtitle>
              
              <template v-slot:append>
                <!-- Indicador de Nota con Color -->
                <v-chip 
                  label 
                  size="large" 
                  class="font-weight-bold"
                  :color="getChipColor(nota.score)"
                >
                  {{ nota.score.toFixed(1) }}
                </v-chip>
              </template>
            </v-list-item>
          </v-list>
          
          <v-divider class="mt-4"></v-divider>
          <p class="text-caption mt-2 text-right" 
             :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Profesor: {{ materia.teacher }}
          </p>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()

const notasPorMateria = ref([
  { 
    id: 1, 
    name: 'Matemáticas', 
    teacher: 'Carlos Gómez', 
    average: 4.2, 
    icon: 'mdi-calculator-variant', 
    category: 'Ciencias',
    grades: [
      { description: 'Examen Unidad 1', score: 4.5, weight: 0.4, date: '15/03/2025' },
      { description: 'Trabajo en Grupo: Ecuaciones', score: 3.8, weight: 0.3, date: '01/04/2025' },
      { description: 'Quiz Semanal (Promedio)', score: 4.3, weight: 0.3, date: '20/04/2025' },
    ]
  },
  { 
    id: 2, 
    name: 'Lenguaje y Literatura', 
    teacher: 'Ana María Torres', 
    average: 3.4, 
    icon: 'mdi-feather', 
    category: 'Humanidades',
    grades: [
      { description: 'Ensayo Crítico', score: 3.2, weight: 0.5, date: '10/03/2025' },
      { description: 'Lectura Comprensiva', score: 3.6, weight: 0.3, date: '25/03/2025' },
      { description: 'Presentación Oral', score: 3.5, weight: 0.2, date: '05/04/2025' },
    ]
  },
  { 
    id: 3, 
    name: 'Ciencias Naturales', 
    teacher: 'Elena Ríos', 
    average: 4.8, 
    icon: 'mdi-dna', 
    category: 'Ciencias',
    grades: [
      { description: 'Laboratorio: Células', score: 5.0, weight: 0.4, date: '02/03/2025' },
      { description: 'Prueba de Biodiversidad', score: 4.6, weight: 0.4, date: '18/03/2025' },
      { description: 'Participación y Cuaderno', score: 5.0, weight: 0.2, date: '30/04/2025' },
    ]
  },
  { 
    id: 4, 
    name: 'Historia', 
    teacher: 'Javier Soto', 
    average: 3.9, 
    icon: 'mdi-gavel', 
    category: 'Humanidades',
    grades: [
      { description: 'Trabajo de Investigación', score: 4.1, weight: 0.6, date: '10/04/2025' },
      { description: 'Exposición: Revolución', score: 3.5, weight: 0.4, date: '20/04/2025' },
    ]
  },
  { 
    id: 5, 
    name: 'Educación Física', 
    teacher: 'Marta López', 
    average: 4.9, 
    icon: 'mdi-soccer', 
    category: 'Deportes', 
    grades: [
      { description: 'Resistencia Aeróbica', score: 4.7, weight: 0.4, date: '05/04/2025' },
      { description: 'Prueba de Baloncesto', score: 5.0, weight: 0.4, date: '15/04/2025' },
      { description: 'Participación en Clases', score: 5.0, weight: 0.2, date: '30/04/2025' },
    ]
  },
  { 
    id: 6, 
    name: 'Inglés', 
    teacher: 'Patricia Muñoz', 
    average: 3.7, 
    icon: 'mdi-web', 
    category: 'Idiomas', 
    grades: [
      { description: 'Writing Test', score: 3.5, weight: 0.4, date: '10/03/2025' },
      { description: 'Speaking Presentation', score: 4.0, weight: 0.3, date: '20/03/2025' },
      { description: 'Grammar Quiz', score: 3.5, weight: 0.3, date: '01/04/2025' },
    ]
  },
]);

const getPanelColor = (category, isDark) => {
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

const getGradeColor = (average) => {
  if (average >= 4.5) return '#28a745';
  if (average >= 3.0) return '#ffc107'; 
  return '#dc3545'; 
};

const getChipColor = (score) => {
  if (score >= 4.0) return 'success';
  if (score >= 3.0) return 'warning';
  return 'error';
};
</script>

<style scoped>
.v-expansion-panel {
  border: 1px solid rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.v-expansion-panel-title {
  padding: 16px 24px;
}
</style>
