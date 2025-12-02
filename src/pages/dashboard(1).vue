<template>
  <v-app>
    <!-- Barra superior -->
    <v-app-bar color="primary" dark>
      <!-- Botón hamburguesa -->
      <v-app-bar-nav-icon @mouseenter="drawer = true" />

      <!-- Logo y nombre -->
      <v-img
        src="https://via.placeholder.com/40"
        alt="Logo colegio"
        contain
        width="40"
        class="mr-2"
      ></v-img>
      <v-toolbar-title>Colegio San Rafael</v-toolbar-title>

      <v-spacer></v-spacer>

      <!-- Botón de cerrar sesión -->
      <v-btn color="red" @click="confirmarCerrarSesion">Salir</v-btn>
    </v-app-bar>

    <!-- Barra lateral -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      width="260"
      @mouseleave="drawer = false"
    >
      <!-- Información del usuario -->
      <v-list-item>
        <v-avatar size="50">
          <v-img src="https://via.placeholder.com/100" alt="Foto del estudiante"></v-img>
        </v-avatar>
        <v-list-item-content>
          <v-list-item-title class="font-weight-medium">Juan Pérez</v-list-item-title>
          <v-list-item-subtitle>juanperez@colegio.edu</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider></v-divider>

      <!-- Opciones del menú -->
      <v-list dense>
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :to="item.route"
          link
          prepend-icon="mdi-chevron-right"
        >
          <template #prepend>
            <v-icon>{{ item.icon }}</v-icon>
          </template>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Contenido principal -->
    <v-main>
      <router-view />
    </v-main>

    <!-- Diálogo de confirmación -->
    <v-dialog v-model="confirmDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">¿Cerrar sesión?</v-card-title>
        <v-card-text>¿Estás seguro de que deseas cerrar sesión?</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="confirmDialog = false">Cancelar</v-btn>
          <v-btn color="red" text @click="cerrarSesion">Aceptar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const drawer = ref(false)
const confirmDialog = ref(false)

const menuItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', route: '/dashboard' },
  { title: 'Materias', icon: 'mdi-book-open-page-variant', route: '/dashboard/materias' },
  { title: 'Notas', icon: 'mdi-chart-bar', route: '/dashboard/notas' },
  { title: 'Opciones', icon: 'mdi-cog', route: '/dashboard/opciones' },
  { title: 'Estadísticas', icon: 'mdi-chart-line', route: '/dashboard/estadisticas' },
]

const confirmarCerrarSesion = () => {
  confirmDialog.value = true
}

const cerrarSesion = () => {
  confirmDialog.value = false
  router.push('/')
}
</script>

<style scoped>
.v-list-item {
  transition: background-color 0.2s;
}
.v-list-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
</style>
