<template>
<v-app>
    <!-- Topbar solo para la página de inicio -->
    <v-app-bar 
      app 
      color="blue lighten-1" 
      elevation="2" 
      dense
      :dark="!isDark" 
    >
      <v-container class="d-flex align-center" fluid>
        <div class="d-flex align-center">
          <!-- Logo del Colegio -->
          <v-avatar size="45" class="mr-3" color="transparent">
            <v-img 
              :src="logoUrl" 
              alt="Logo del Colegio San Gabriel"
              cover
            >
              <template v-slot:placeholder>
                <v-icon color="blue lighten-1">mdi-school</v-icon>
              </template>
            </v-img>
          </v-avatar>

          <div>
            <div class="text-h6 font-weight-bold white--text">Colegio San Gabriel</div>
            <div class="text-caption white--text">Educación con sentido</div>
          </div>
        </div>

        <v-spacer />

        <v-btn text class="ma-0 white--text hidden-sm-and-down" @click="nav('/')">Inicio</v-btn>
        <v-btn text class="ma-0 white--text hidden-sm-and-down" @click="nav('/mision')">Misión</v-btn>
        <v-btn text class="ma-0 white--text hidden-sm-and-down" @click="nav('/vision')">Visión</v-btn>
        

        <v-btn icon @click="toggleTheme" class="mr-2 white--text">
         <v-icon>{{ isDark ? 'mdi-white-balance-sunny' : 'mdi-moon-waning-crescent' }}</v-icon>
        </v-btn>
        
        <v-btn color="white" class="font-weight-bold blue--text mr-2" @click="showRegister = true">
          <v-icon start>mdi-account-plus</v-icon>
          Registrarse
        </v-btn>
        
        <v-btn color="white" class="font-weight-bold blue--text" @click="showLogin = true">
            <v-icon start>mdi-login</v-icon>
            Acceder
        </v-btn>
      </v-container>
    </v-app-bar>

    <v-main>
        <v-container fluid class="pa-0">

            <v-card flat tile class="text-center hero-banner" :dark="isDark">
                <v-img 
                    :src="heroBanner.imgUrl" 
                    :height="$vuetify.display.smAndDown ? '250' : '450'" 
                    cover
                >
                    <div class="d-flex flex-column fill-height justify-center align-center white--text pa-4 hero-overlay">
                        <h1 class="text-h3 text-sm-h2 text-md-h1 font-weight-black mb-4 display-1">
                            {{ heroBanner.title }}
                        </h1>
                        <h2 class="text-subtitle-1 text-sm-h6 font-weight-regular mb-8">
                            {{ heroBanner.subtitle }}
                        </h2>
                        <v-btn size="large" color="orange darken-1" @click="nav('/mision')">
                            Conoce Más
                        </v-btn>
                    </div>
                </v-img>
            </v-card>

            <v-container class="py-12">
                <h2 class="text-h4 text-center font-weight-bold mb-8 text-blue-darken-2" :class="isDark ? 'text-white' : 'text-blue-darken-2'">
                    Últimas Noticias de la Institución
                </h2>
                
                <v-row>
                    <v-col 
                        v-for="item in newsItems" 
                        :key="item.id" 
                        cols="12" 
                        sm="6" 
                        lg="4"
                    >
                        <v-card 
                            class="rounded-xl news-card" 
                            elevation="4" 
                            @click="openNews(item)"
                        >
                            <v-img 
                                :src="item.imgUrl" 
                                height="200px" 
                                cover
                                class="align-end"
                            >
                                <v-chip 
                                    class="ma-2 font-weight-bold" 
                                    color="orange darken-1" 
                                    size="small"
                                >
                                    {{ item.category }}
                                </v-chip>
                            </v-img>
                            
                            <v-card-title class="text-subtitle-1 font-weight-bold">
                                {{ item.title }}
                            </v-card-title>
                            <v-card-text class="text-caption text-medium-emphasis">
                                {{ item.excerpt }}
                                <div class="mt-2 text-primary font-weight-medium">Leer más...</div>
                            </v-card-text>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>

            <v-container fluid class="py-12 bg-lighten-3" :class="isDark ? 'bg-blue-grey-darken-4' : 'bg-grey-lighten-4'">
                <h2 class="text-h4 text-center font-weight-bold mb-8 text-blue-darken-2" :class="isDark ? 'text-white' : 'text-blue-darken-2'">
                    Nuestra Promesa
                </h2>
                <v-row justify="center">
                    <v-col v-for="(card, i) in valueCards" :key="i" cols="12" sm="6" md="4">
                        <v-card 
                            class="rounded-xl pa-6 text-center h-100 feature-card" 
                            elevation="6" 
                            :color="isDark ? 'blue-grey-darken-3' : 'white'"
                        >
                            <v-icon size="48" color="blue darken-1" class="mb-4">{{ card.icon }}</v-icon>
                            <v-card-title class="text-h6 font-weight-bold justify-center pa-1">{{ card.title }}</v-card-title>
                            <v-card-text class="text-body-2">{{ card.subtitle }}</v-card-text>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>

        </v-container>
    </v-main>

    <v-footer 
        class="bg-blue darken-1 white--text py-8" 
        :color="isDark ? 'blue-grey-darken-4' : 'blue darken-1'"
    >
        <v-container>
            <v-row>
                <v-col cols="12" md="4">
                    <div class="text-h6 font-weight-bold mb-3">Colegio San Gabriel</div>
                    <p class="text-caption">Educación para transformar el futuro.</p>
                </v-col>
                <v-col cols="12" md="4">
                    <div class="text-h6 font-weight-bold mb-3">Contacto</div>
                    <p class="text-caption mb-1">
                        <v-icon size="16" class="mr-2">mdi-phone</v-icon> (555) 123-4567
                    </p>
                    <p class="text-caption">
                        <v-icon size="16" class="mr-2">mdi-email</v-icon> info@colegiosangabriel.edu
                    </p>
                </v-col>
                <v-col cols="12" md="4" class="text-md-right">
                    <div class="text-h6 font-weight-bold mb-3">Síguenos</div>
                    <v-btn
                        v-for="icon in socialIcons"
                        :key="icon"
                        :icon="icon"
                        variant="text"
                        size="small"
                        class="mx-1 white--text"
                    ></v-btn>
                </v-col>
            </v-row>
            <v-divider class="my-4"></v-divider>
            <div class="text-center text-caption">
                &copy; {{ new Date().getFullYear() }} Colegio San Gabriel. Todos los derechos reservados.
            </div>
        </v-container>
    </v-footer>

    <!-- Diálogo de registro (nuevo) -->
    <v-dialog v-model="showRegister" max-width="400px">
        <v-card class="rounded-xl pa-4" :dark="isDark">
            <v-card-title class="text-h5 font-weight-bold text-center">
                Registro de Nuevo Usuario
            </v-card-title>
            <v-card-text>
                <v-form ref="registerForm" v-model="registerValid" lazy-validation>
                    <v-text-field
                        v-model="newUser.nombre"
                        label="Nombre Completo"
                        prepend-inner-icon="mdi-account"
                        variant="outlined"
                        density="compact"
                        required
                        :rules="[v => !!v || 'Nombre requerido']"
                    ></v-text-field>
                    <v-text-field
                        v-model="newUser.email"
                        label="Correo Electrónico"
                        prepend-inner-icon="mdi-email"
                        variant="outlined"
                        density="compact"
                        required
                        :rules="[v => !!v || 'Email requerido', v => /.+@.+\..+/.test(v) || 'Email inválido']"
                    ></v-text-field>
                    <v-text-field
                        v-model="newUser.password"
                        label="Contraseña"
                        prepend-inner-icon="mdi-lock"
                        type="password"
                        variant="outlined"
                        density="compact"
                        required
                        :rules="passwordRules"
                    ></v-text-field>
                    <v-text-field
                        v-model="newUser.confirmPassword"
                        label="Confirmar Contraseña"
                        prepend-inner-icon="mdi-lock-check"
                        type="password"
                        variant="outlined"
                        density="compact"
                        required
                        :rules="confirmPasswordRules"
                    ></v-text-field>
                </v-form>
            </v-card-text>
            <v-card-actions class="d-flex justify-center">
                <v-btn color="blue darken-1" block @click="doRegister">
                    Crear Cuenta
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <v-dialog v-model="showLogin" max-width="400px">
        <v-card class="rounded-xl pa-4" :dark="isDark">
            <v-card-title class="text-h5 font-weight-bold text-center">
                Acceso para Estudiantes
            </v-card-title>
            <v-card-text>
                <v-text-field
                    v-model="login.email"
                    label="Correo Electrónico"
                    prepend-inner-icon="mdi-email"
                    variant="outlined"
                    density="compact"
                    required
                ></v-text-field>
                <v-text-field
                    v-model="login.password"
                    label="Contraseña"
                    prepend-inner-icon="mdi-lock"
                    type="password"
                    variant="outlined"
                    density="compact"
                    required
                ></v-text-field>
            </v-card-text>
            <v-card-actions class="d-flex justify-center">
                <v-btn color="blue darken-1" block @click="doLogin">
                    Ingresar al Dashboard
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <v-dialog v-model="showNewsDetail" max-width="800px">
        <v-card class="rounded-xl" :dark="isDark">
            <v-img 
                :src="selectedNews.imgUrl" 
                height="300px" 
                cover
                class="align-end"
            >
                <v-card-title class="white--text text-h5 font-weight-bold news-title-overlay">{{ selectedNews.title }}</v-card-title>
            </v-img>
            <v-card-text class="pa-6">
                <v-chip color="orange darken-1" size="small" class="mb-4 font-weight-bold">
                    {{ selectedNews.category }}
                </v-chip>
                <p class="text-body-1 mb-4">{{ selectedNews.fullContent }}</p>
                <p class="text-caption text-medium-emphasis">Fecha de Publicación: {{ selectedNews.date }}</p>
            </v-card-text>
            <v-card-actions class="pa-4 pt-0">
                <v-spacer></v-spacer>
                <v-btn color="blue darken-1" text @click="showNewsDetail = false">
                    Cerrar
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

</v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const { isDark, toggleTheme } = useTheme()
const logoUrl = ref('https://sangabrielriobamba.edu.ec/wp-content/uploads/2023/08/cropped-logo-inferior-web.png') // <-- ¡LOGO AQUÍ!
const showLogin = ref(false)
const showRegister = ref(false) // Nueva para el diálogo de registro
const registerValid = ref(false)
const newUser = ref({
  nombre: '',
  email: '',
  password: '',
  confirmPassword: ''
})
const login = ref({
    email: '',
    password: ''
})

// Reglas de validación para contraseña
const passwordRules = [
  v => !!v || 'Contraseña requerida',
  v => v.length >= 8 || 'La contraseña debe tener al menos 8 caracteres',
  v => /[A-Z]/.test(v) || 'Debe incluir al menos una mayúscula',
  v => /[a-z]/.test(v) || 'Debe incluir al menos una minúscula',
  v => /[0-9]/.test(v) || 'Debe incluir al menos un número'
]

// Reglas para confirmar contraseña
const confirmPasswordRules = [
  v => !!v || 'Confirmación requerida',
  v => v === newUser.value.password || 'Las contraseñas no coinciden'
]

const heroBanner = ref({
    title: 'Bienvenidos al Colegio San Gabriel',
    subtitle: 'Donde la educación y los valores forman el futuro.',
    imgUrl: 'https://png.pngtree.com/thumb_back/fw800/background/20190222/ourmid/pngtree-blue-gradient-air-cool-tone-ppt-background-template-windppt-templateppt-gradient-image_54574.jpg' 
})

const showNewsDetail = ref(false)
const selectedNews = ref({}) 
const newsItems = ref([
    { 
        id: 1, 
        category: 'Académico', 
        title: '¡Récord en las Olimpiadas de Matemáticas!', 
        excerpt: 'Nuestros estudiantes ganaron el primer lugar en la competencia regional.',
        fullContent: 'El equipo de tercer ciclo demostró un desempeño excepcional, superando a más de 50 instituciones. Este logro es reflejo de su dedicación y el compromiso de nuestros docentes.',
        date: '15 de Octubre, 2025',
        imgUrl: 'https://th.bing.com/th/id/R.10296b5bf730fe1e6bdddbe1f8a293c5?rik=bt6LtGHWZtCHDg&pid=ImgRaw&r=0' 
    },
    { 
        id: 2, 
        category: 'Deportes', 
        title: 'Torneo Intercolegial de Fútbol Femenino', 
        excerpt: 'El equipo de fútbol femenino avanza a la final de la liga.',
        fullContent: 'Con una victoria contundente de 3-1 en la semifinal, nuestras jugadoras aseguran su cupo en la final. Invitamos a toda la comunidad a apoyarlas.',
        date: '10 de Octubre, 2025',
        imgUrl: 'https://www.desdesoria.es/media/desdesoria/images/2023/04/24/2023042417192984638.jpg' 
    },
    { 
        id: 3, 
        category: 'Eventos', 
        title: 'Gran Fiesta de la Ciencia y Tecnología', 
        excerpt: 'Exposición de proyectos innovadores creados por los estudiantes.',
        fullContent: 'Este año, la feria de ciencia presentó más de 40 proyectos, desde robótica básica hasta soluciones de energía sostenible. ¡El futuro está en sus manos!',
        date: '05 de Octubre, 2025',
        imgUrl: 'https://lapresentacionpitalito.edu.co/wp-content/uploads/2023/07/WhatsApp-Image-2023-11-13-at-11.26.42-AM-7.jpeg' 
    },
])


const openNews = (news) => {
    selectedNews.value = news
    showNewsDetail.value = true
}

const valueCards = ref([
  { title: 'Formación Integral', icon: 'mdi-hand-heart', subtitle: 'Énfasis en valores, ética y desarrollo personal.' },
  { title: 'Innovación y Conocimiento', icon: 'mdi-lightbulb-on', subtitle: 'Metodologías activas y tecnología.' },
  { title: 'Compromiso y Excelencia', icon: 'mdi-medal', subtitle: 'Resultados académicos con sentido social.' },
])

const socialIcons = ref([
  'mdi-facebook',
  'mdi-twitter',
  'mdi-linkedin',
  'mdi-instagram',
])

const nav = (link) => {
  try { router.push(link) } catch { }
}

const doRegister = async () => {
  if (!registerValid.value) return // Validar formulario

  // No envíes confirmPassword al backend
  const userToSave = {
    nombre: newUser.value.nombre,
    email: newUser.value.email,
    password: newUser.value.password // En producción, hashea la contraseña
  }

  try {
    const response = await fetch('http://localhost:3000/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userToSave)
    })
    if (response.ok) {
      showRegister.value = false
      newUser.value = { nombre: '', email: '', password: '', confirmPassword: '' } // Resetear
      // Opcional: redirigir a dashboard o mostrar mensaje de éxito
      router.push('/dashboard')
    } else {
      console.error('Error al registrar usuario')
    }
  } catch (error) {
    console.error('Error:', error)
  }
}

const doLogin = () => {
  if (!login.value.email || !login.value.password) {
    console.error('Por favor completa correo y contraseña'); 
    return
  }
  showLogin.value = false
  router.push('/dashboard')
}
</script>

<style scoped>
.hero-banner {
    position: relative;
}

.hero-overlay {
    background: rgba(0, 0, 0, 0.4); 
}

.display-1 {
  font-size: 2.2rem;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8); 
}

.news-card {
    cursor: pointer;
    transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}
.news-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15) !important;
}

.news-title-overlay {
    position: absolute;
    bottom: 0;
    width: 100%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0));
    padding: 16px;
}

.feature-card {
    transition: transform 0.3s ease;
}
.feature-card:hover {
    transform: scale(1.05);
}

</style>