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
            mdi-chart-line-stacked
          </v-icon>
        </v-col>
        <v-col>
          <h1 class="text-h4 font-weight-black" :class="isDark ? 'text-white' : 'text-green-darken-2'">
            Rendimiento y Estadísticas
          </h1>
          <p class="text-subtitle-1" :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Análisis visual de tu progreso académico.
          </p>
        </v-col>
      </v-row>
    </v-sheet>

   
    <v-row>
      <v-col cols="12" sm="6" md="4">
        <v-card 
          class="rounded-xl pa-4 d-flex align-center card-hover-shadow" 
          :color="isDark ? 'primary-darken-1' : 'primary'" 
          elevation="4"
        >
          <v-icon size="48" class="mr-4">mdi-star-four-points</v-icon>
          <div>
            <div class="text-subtitle-1 font-weight-medium">Promedio General</div>
            <div class="text-h4 font-weight-black">{{ kpis.average.toFixed(2) }}</div>
          </div>
        </v-card>
      </v-col>

      <!-- Materias Aprobadas -->
      <v-col cols="12" sm="6" md="4">
        <v-card 
          class="rounded-xl pa-4 d-flex align-center card-hover-shadow" 
          :color="isDark ? 'orange-darken-2' : 'orange-darken-1'" 
          elevation="4"
        >
          <v-icon size="48" class="mr-4">mdi-check-circle</v-icon>
          <div>
            <div class="text-subtitle-1 font-weight-medium">Materias Aprobadas</div>
            <div class="text-h4 font-weight-black">{{ kpis.passed }}/{{ kpis.totalSubjects }}</div>
          </div>
        </v-card>
      </v-col>

      <!-- Asistencia -->
      <v-col cols="12" sm="6" md="4">
        <v-card 
          class="rounded-xl pa-4 d-flex align-center card-hover-shadow" 
          :color="isDark ? 'green-darken-2' : 'green-darken-1'" 
          elevation="4"
        >
          <v-icon size="48" class="mr-4">mdi-clipboard-account</v-icon>
          <div>
            <div class="text-subtitle-1 font-weight-medium">Nivel de Asistencia</div>
            <div class="text-h4 font-weight-black">{{ kpis.attendance.toFixed(1) }}%</div>
          </div>
        </v-card>
      </v-col>
    </v-row>
    
    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <v-card class="rounded-xl pa-4" elevation="4" :color="isDark ? 'blue-grey-darken-3' : 'white'">
          <v-card-title class="text-subtitle-1 font-weight-bold">
            Tendencia de Promedio por Periodo
          </v-card-title>
          <v-card-text>
            <div class="chart-container">
              <div class="d-flex justify-space-around align-end pt-4" style="height: 250px;">
                <div v-for="(item, index) in trendData.data" :key="index" class="bar-column">
                  <!-- Barra de Promedio -->
                  <v-sheet 
                    :height="getTrendHeight(item)" 
                    :color="isDark ? 'blue-lighten-2' : 'primary'"
                    class="rounded-t-lg transition-height" 
                    :elevation="2"
                  >
                  </v-sheet>
                  <!-- Etiqueta de Promedio -->
                  <div class="text-caption font-weight-bold mt-1" :class="isDark ? 'text-white' : 'text-black'">
                    {{ item.toFixed(2) }}
                  </div>
                  <!-- Etiqueta de Periodo -->
                  <div class="text-caption text-medium-emphasis mt-1">{{ trendData.labels[index] }}</div>
                </div>
              </div>
              <v-divider class="mt-2"></v-divider>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="rounded-xl pa-4" elevation="4" :color="isDark ? 'blue-grey-darken-3' : 'white'">
          <v-card-title class="text-subtitle-1 font-weight-bold">
            Distribución de Materias
          </v-card-title>
          <v-card-text>
            <div 
              v-for="(item, index) in categoryDistribution.labels" 
              :key="item" 
              class="mb-4"
            >
              <div class="d-flex justify-space-between text-caption font-weight-bold mb-1" :class="isDark ? 'text-white' : 'text-black'">
                <span>{{ item }}</span>
                <span>{{ categoryDistribution.counts[index] }} Materias</span>
              </div>
              <v-progress-linear
                :model-value="(categoryDistribution.counts[index] / kpis.totalSubjects) * 100"
                :color="categoryDistribution.colors[index]"
                height="10"
                rounded
              ></v-progress-linear>
            </div>
            <v-divider class="mt-4"></v-divider>
            <div class="text-body-2 font-weight-medium mt-3" :class="isDark ? 'text-white' : 'text-black'">
                Total de Materias: {{ kpis.totalSubjects }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- 4. Tabla de Desempeño por Categoría -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card class="rounded-xl pa-4" elevation="4" :color="isDark ? 'blue-grey-darken-3' : 'white'">
          <v-card-title class="text-subtitle-1 font-weight-bold">
            Detalle de Rendimiento por Categoría
          </v-card-title>
          <v-table density="comfortable" class="mt-3" :class="isDark ? 'bg-blue-grey-darken-3' : 'bg-white'">
            <thead>
              <tr>
                <th class="text-left text-uppercase text-caption font-weight-bold" :class="isDark ? 'text-white' : 'text-black'">Categoría</th>
                <th class="text-left text-uppercase text-caption font-weight-bold" :class="isDark ? 'text-white' : 'text-black'">Promedio</th>
                <th class="text-left text-uppercase text-caption font-weight-bold" :class="isDark ? 'text-white' : 'text-black'">Materias</th>
                <th class="text-left text-uppercase text-caption font-weight-bold" :class="isDark ? 'text-white' : 'text-black'">Mejor Nota</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in categoryPerformance" :key="item.category">
                <td class="font-weight-medium" :class="isDark ? 'text-white' : 'text-black'">{{ item.category }}</td>
                <td>
                  <v-chip 
                    size="small"
                    class="font-weight-bold"
                    :color="getGradeColor(item.average)"
                    variant="flat"
                  >
                    {{ item.average.toFixed(1) }}
                  </v-chip>
                </td>
                <td :class="isDark ? 'text-white' : 'text-black'">{{ item.subjects }}</td>
                <td :class="isDark ? 'text-white' : 'text-black'">{{ item.bestGrade }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()

// Datos Simulados
const kpis = ref({
  average: 4.15,
  passed: 5,
  totalSubjects: 6,
  attendance: 98.5
})

const trendData = {
  labels: ['P1 (2023)', 'P2 (2023)', 'P3 (2023)', 'P4 (2023)', 'P1 (2024)'],
  data: [3.8, 4.1, 4.0, 4.3, 4.15] 
}

const categoryDistribution = {
  labels: ['Ciencias', 'Humanidades', 'Deportes', 'Idiomas'],
  counts: [2, 2, 1, 1],
  colors: ['light-blue', 'deep-orange', 'green', 'purple'] // Nombres de colores de Vuetify
}

const categoryPerformance = ref([
  { category: 'Ciencias', average: 4.5, subjects: 2, bestGrade: 4.8 },
  { category: 'Humanidades', average: 3.6, subjects: 2, bestGrade: 3.9 },
  { category: 'Deportes', average: 4.9, subjects: 1, bestGrade: 4.9 },
  { category: 'Idiomas', average: 3.7, subjects: 1, bestGrade: 3.7 },
])

 
const getTrendHeight = (average) => {
  const minAvg = 3.0
  const maxAvg = 5.0
  const minHeight = 50
  const maxHeight = 200

  const normalized = (average - minAvg) / (maxAvg - minAvg)
  
  return Math.round(minHeight + (maxHeight - minHeight) * normalized)
}

const getGradeColor = (average) => {
  if (average >= 4.5) return 'green-darken-1'; 
  if (average >= 3.0) return 'orange-darken-1'; 
  return 'red-darken-1'; 
};
</script>

<style scoped>
.transition-height {
  transition: height 0.6s ease-out;
}

.bar-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 15%; 
  cursor: default;
}

.card-hover-shadow {
  transition: box-shadow 0.3s ease-in-out;
}

.card-hover-shadow:hover {
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.25) !important;
}
</style>