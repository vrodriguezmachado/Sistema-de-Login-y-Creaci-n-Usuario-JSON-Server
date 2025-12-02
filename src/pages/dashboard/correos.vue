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
          <v-icon size="50" :color="isDark ? 'red-lighten-2' : 'red-darken-2'">
            mdi-email-multiple-outline
          </v-icon>
        </v-col>
        <v-col>
          <h1 class="text-h4 font-weight-black" :class="isDark ? 'text-white' : 'text-red-darken-2'">
            Bandeja de Novedades
          </h1>
          <p class="text-subtitle-1" :class="isDark ? 'text-grey-lighten-3' : 'text-grey-darken-1'">
            Comunícate con tus profesores y mantente al tanto de anuncios importantes.
          </p>
        </v-col>
      </v-row>
    </v-sheet>
    
    <!-- Listado de Correos/Notificaciones -->
    <v-card 
      class="rounded-xl"
      :color="isDark ? 'blue-grey-darken-4' : 'white'"
      elevation="4"
    >
      <v-toolbar flat>
        <v-toolbar-title class="font-weight-bold">
          Últimas Noticias ({{ filteredMails.length }})
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn 
          icon 
          :color="isDark ? 'grey-lighten-1' : 'grey-darken-2'" 
          @click="isDark = !isDark"
        >
          <v-icon>mdi-refresh</v-icon>
        </v-btn>
      </v-toolbar>

      <v-divider></v-divider>

      <!-- Lista de Correos -->
      <v-list class="pa-0">
        <v-list-item
          v-for="(mail, index) in filteredMails"
          :key="mail.id"
          @click="openMail(mail)"
          :class="{ 
            'bg-red-lighten-5': !mail.read && !isDark, 
            'hover:bg-blue-grey-darken-3': isDark,
            'hover:bg-grey-lighten-4': !isDark,
          }"
          :color="!mail.read ? 'red' : undefined"
          class="py-3 border-b"
        >
          <template v-slot:prepend>
            <v-avatar 
              :color="mail.read ? 'grey-lighten-1' : 'red-lighten-2'" 
              size="40"
              class="mr-3"
            >
              <v-icon :color="mail.read ? 'grey-darken-1' : 'red-darken-2'">
                {{ mail.icon || 'mdi-email-outline' }}
              </v-icon>
            </v-avatar>
          </template>

          <v-list-item-title 
            class="font-weight-bold" 
            :class="{ 'text-red-darken-2': !mail.read && !isDark, 'font-weight-black': !mail.read }"
          >
            {{ mail.subject }}
          </v-list-item-title>
          
          <v-list-item-subtitle class="text-caption">
            De: <span class="font-weight-medium">{{ mail.sender }}</span>
          </v-list-item-subtitle>

          <template v-slot:append>
            <div class="d-flex flex-column text-right">
              <span class="text-caption text-grey">{{ mail.time }}</span>
              <v-chip 
                v-if="!mail.read" 
                color="red" 
                size="x-small" 
                label 
                class="mt-1 font-weight-bold"
              >
                NUEVO
              </v-chip>
            </div>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- Diálogo para ver el detalle del correo -->
    <v-dialog v-model="mailDialog" max-width="800">
      <v-card class="rounded-xl pa-4" :color="isDark ? 'blue-grey-darken-3' : 'white'">
        <v-card-title class="text-h5 font-weight-black d-flex justify-space-between align-center">
          <span>{{ selectedMail.subject }}</span>
          <v-btn icon @click="mailDialog = false" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        
        <v-card-subtitle class="text-caption mb-4">
          De: {{ selectedMail.sender }} | {{ selectedMail.time }}
        </v-card-subtitle>

        <v-card-text class="text-body-1">
          <p class="mb-4" v-html="selectedMail.content"></p>
          
          <v-alert 
            v-if="selectedMail.attachments.length" 
            type="info" 
            variant="tonal" 
            class="rounded-lg mt-4"
          >
            <div class="font-weight-bold mb-1">Archivos Adjuntos:</div>
            <v-list density="compact" class="bg-transparent">
              <v-list-item 
                v-for="(attach, i) in selectedMail.attachments" 
                :key="i"
                :title="attach"
                prepend-icon="mdi-file-download-outline"
                class="pa-0"
              />
            </v-list>
          </v-alert>
        </v-card-text>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()

const mails = ref([
  {
    id: 1,
    subject: 'Recordatorio: Entrega de Proyecto de Modelado Geométrico',
    sender: 'Carlos Gómez (Matemáticas)',
    time: 'Hoy, 10:30 AM',
    read: false,
    content: 'Estimados estudiantes,<br><br>Les recuerdo que la fecha límite para la entrega del **Proyecto de Modelado Geométrico** es el próximo viernes. Asegúrense de subir el archivo a la plataforma antes de las 11:59 PM.<br><br>¡Cualquier duda, pregunten en clase!',
    icon: 'mdi-alert-octagon',
    attachments: ['Rubrica_Proyecto.pdf'],
  },
  {
    id: 2,
    subject: 'Reunión Informativa sobre Viaje de Estudios',
    sender: 'Dirección Académica',
    time: 'Ayer, 3:00 PM',
    read: true,
    content: 'Se invita a todos los padres y estudiantes interesados en el viaje de estudios de fin de curso a una reunión informativa virtual. Pueden encontrar el enlace de conexión en el archivo adjunto.<br><br>Fecha: 15 de Noviembre<br>Hora: 7:00 PM',
    icon: 'mdi-calendar-check',
    attachments: ['Link_Reunion.docx', 'Itinerario_Preliminar.pdf'],
  },
  {
    id: 3,
    subject: 'Nueva Tarea: Mapa Conceptual de la Revolución Industrial',
    sender: 'Javier Soto (Historia)',
    time: '24 Oct, 9:00 AM',
    read: true,
    content: 'Se ha asignado una nueva actividad en la plataforma: la creación de un mapa conceptual sobre la Revolución Industrial. La fecha de entrega es el 18 de noviembre.',
    icon: 'mdi-gavel',
    attachments: [],
  },
  {
    id: 4,
    subject: '¡Felicidades por su excelente promedio!',
    sender: 'Consejería Estudiantil',
    time: '20 Oct, 11:00 AM',
    read: false,
    content: 'Querido Juan, queremos felicitarte por tu desempeño académico sobresaliente este periodo. ¡Sigue así!',
    icon: 'mdi-trophy',
    attachments: [],
  },
]);

const mailDialog = ref(false);
const selectedMail = ref({ subject: '', sender: '', time: '', content: '', attachments: [] });

const filteredMails = computed(() => {
  return mails.value;
});

const openMail = (mail) => {
  selectedMail.value = mail;
  mailDialog.value = true;
  mail.read = true; 
};
</script>

<style scoped>
.v-list-item.bg-red-lighten-5 {
  background-color: #ffebee !important; 
}
.border-b {
  border-bottom: 1px solid rgba(128, 128, 128, 0.1) !important;
}
.v-list-item {
  transition: background-color 0.3s ease;
}
</style>
