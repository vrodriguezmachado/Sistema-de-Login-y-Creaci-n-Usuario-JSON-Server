<template>
  <v-app>
    <!-- Barra superior -->
    <v-app-bar 
      app 
      :color="isDark ? 'blue-grey-darken-3' : 'blue lighten-1'" 
      :dark="!isDark"
      elevation="4"
    >
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      
      <!-- Logo y Nombre del Colegio -->
       <div class="d-flex align-center">
          <v-avatar size="45" class="mr-3" color="transparent">
            <v-img 
              :src="logoUrl" 
              alt="Logo del Colegio San Gabriel"
              cover
            >
              <!-- Fallback si la imagen no carga -->
              <template v-slot:placeholder>
                <v-icon color="white">mdi-shield-school</v-icon>
              </template>
            </v-img>
          </v-avatar>

          <v-toolbar-title class="text-h6 font-weight-bold white--text">
            Colegio San Gabriel
          </v-toolbar-title>
      </div>
      
      <v-spacer></v-spacer>

      <!-- Botón modo oscuro / claro -->
      <v-btn icon @click="toggleTheme" class="mr-2 white--text">
       <v-icon>{{ isDark ? 'mdi-white-balance-sunny' : 'mdi-moon-waning-crescent' }}</v-icon>
      </v-btn>

      <!-- Nuevo Botón de Salir (con ícono y Tooltip) -->
      <v-tooltip location="bottom">
          <template v-slot:activator="{ props }">
              <v-btn icon color="white" v-bind="props" @click="confirmLogout" class="mr-2">
                  <v-icon>mdi-logout</v-icon>
              </v-btn>
          </template>
          <span>Cerrar Sesión</span>
      </v-tooltip>
    </v-app-bar>

    <!-- Barra lateral -->
    <v-navigation-drawer app v-model="drawer" temporary>
      <!-- Sección de Perfil del Usuario -->
      <v-sheet 
        :color="isDark ? 'blue-darken-3' : 'blue lighten-1'" 
        :dark="!isDark" 
        class="pa-4 pt-8 mb-4 d-flex align-center"
      >
       <v-avatar color="blue-lighten-1" size="50" class="mr-3">
                        <!-- foto del estudiante -->
          <v-img 
                          :src="studentPhotoUrl" 
                          alt="Foto del Estudiante"
                          cover
                        >
                          <!-- Fallback si la imagen no carga -->
                          <template v-slot:placeholder>
                            <v-icon color="white">mdi-account-circle</v-icon>
                          </template>
            </v-img>
          </v-avatar>
        <div class="white--text">
          <!-- Nombre -->
          <div class="text-h6 font-weight-bold">{{ user.name }}</div>
          
          <!-- Correo -->
          <div class="text-subtitle-2 font-weight-bold opacity-80">
            {{ user.email }}
          </div>
        </div>
      </v-sheet>
      
      <v-divider class="mx-4"></v-divider>

      <!-- Ítems de Navegación -->
      <v-list density="compact" nav class="px-2 mt-2">
        <v-list-item
          v-for="item in items"
          :key="item.title"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          link
          class="my-1 rounded-lg"
          
          :exact="item.to === '/dashboard'" 
          
          active-class="v-list-item--active-custom"
          :class="isDark ? 'active-dark' : 'active-light'"
        >
          <!-- Contenido del ítem -->
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Contenido principal -->
    <v-main>
      <v-container fluid class="pa-4">
        <router-view />
      </v-container>
    </v-main>

    <!-- Diálogo de Confirmación de Salida -->
    <v-dialog v-model="logoutDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h5">Confirmar Cierre de Sesión</v-card-title>
        <v-card-text>
          ¿Estás seguro de que quieres cerrar la sesión actual?
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn text color="grey" @click="logoutDialog = false">Cancelar</v-btn>
          <v-btn color="red" @click="logout">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme' 

const { isDark, toggleTheme } = useTheme()
const router = useRouter()
const drawer = ref(false)
const logoutDialog = ref(false)
const studentPhotoUrl = ref('https://media.licdn.com/dms/image/D4E03AQFluP52QL6gXw/profile-displayphoto-shrink_800_800/0/1665681165890?e=2147483647&v=beta&t=H3_aGhCuBPQoyglCXwDDHp4mgKgDUFh-jwGP6CCkfIQ')
const logoUrl = ref('https://sangabrielriobamba.edu.ec/wp-content/uploads/2023/08/cropped-logo-inferior-web.png')
const user = ref({
  name: 'Juan Pérez',
  email: 'juanperez@colegio.edu'
})

const items = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboard' }, 
  { title: 'Materias', icon: 'mdi-book-open-variant', to: '/dashboard/materias' },
  { title: 'Notas', icon: 'mdi-chart-bar', to: '/dashboard/notas' },
  { title: 'Correos', icon: 'mdi-email-multiple-outline', to: '/dashboard/correos' }, // ¡El enlace re-agregado!
  { title: 'Estadísticas', icon: 'mdi-chart-line', to: '/dashboard/estadisticas' },
  { title: 'Opciones', icon: 'mdi-cog', to: '/dashboard/opciones' },
  { title: 'Usuarios', icon: 'mdi-account', to: '/dashboard/usuarios' }
]

const confirmLogout = () => {
  logoutDialog.value = true
}

const logout = () => {
  logoutDialog.value = false
  router.push('/')
}
</script>

<style scoped>
.v-list-item--active-custom {
  background-color: var(--v-theme-blue-lighten-5, #E3F2FD) !important; 
  color: var(--v-theme-blue-darken-2, #1565C0) !important;
  font-weight: bold;
}

/* Estilo para el modo oscuro */
.v-navigation-drawer .v-list-item.v-list-item--active.active-dark {
  background-color: rgba(255, 255, 255, 0.1) !important; 
  color: white !important; 
  font-weight: bold;
}
.v-navigation-drawer .v-list-item.v-list-item--active.active-light {
  background-color: var(--v-theme-blue-lighten-5, #E3F2FD) !important; 
  color: var(--v-theme-blue-darken-2, #1565C0) !important;
  font-weight: bold;
}
</style>
