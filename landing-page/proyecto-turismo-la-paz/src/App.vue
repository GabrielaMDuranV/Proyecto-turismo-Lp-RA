<template>
  <div id="app">
    <!-- Navegación -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-logo">
          <h2>AR Turismo La Paz</h2>
        </div>
        <div class="nav-menu">
          <a href="#inicio" class="nav-link internal-link">Inicio</a>
          <a href="#demo" class="nav-link internal-link">Demo</a>
          <a href="#desarrollador" class="nav-link internal-link">Desarrollador</a>
          <a :href="linkSistema" class="nav-link cta-nav">Probar Sistema</a>
        </div>
      </div>
    </nav>

    <!-- Sección Hero -->
    <section id="inicio" class="hero-section">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">Bienvenido a La Paz</h1>
          <h2 class="hero-subtitle">{{ nombreProyecto }}</h2>
          <p class="hero-description">Descubre los lugares turísticos más emblemáticos de La Paz con realidad aumentada</p>
          <a :href="linkSistema" class="hero-button" target="_blank">
            Empezar
          </a>
        </div>
        <div class="hero-image">
          <img src="/images/welcome-screen.png" alt="Pantalla de bienvenida" class="hero-img">
        </div>
      </div>
    </section>

    <!-- Sección Demo -->
    <section id="demo" class="demo-section">
      <div class="container">
        <h2 class="section-title">Galería del Proyecto</h2>
        
        <!-- Primera imagen grande -->
        <div class="main-image-container">
          <div class="main-image-wrapper">
            <img src="/images/img2.png" alt="Selección de ubicaciones" class="main-image">
          </div>
          <div class="main-image-info">
            <h3>Selección de Puntos de Interés</h3>
            <div class="location-list">
              <div class="location-item" v-for="location in locations" :key="location.name">
                <span class="location-name">{{ location.name }}</span>
                <span class="location-status">{{ location.status }}</span>
              </div>
            </div>
            <a :href="linkSistema" class="demo-action-button" target="_blank">
              Ver Puntos de Interés
            </a>
          </div>
        </div>

        <!-- Segunda imagen grande -->
        <div class="main-image-container reverse">
          <div class="main-image-info">
            <h3>AR ACTIVO</h3>
            <p class="ar-description">Dato curioso: En su interior hay un museo con arte sacro y catacumbas.</p>
            <p class="ar-subtitle">Experiencia AR en Tiempo Real</p>
            <a :href="linkSistema" class="demo-action-button" target="_blank">
              Activar AR
            </a>
          </div>
          <div class="main-image-wrapper">
            <img src="/images/img3.png" alt="Interfaz de realidad aumentada" class="main-image">
          </div>
        </div>

        <!-- Tercera imagen -->
        <div class="main-image-container">
          <div class="main-image-wrapper">
            <img src="/images/img1.png" alt="Pantalla de bienvenida" class="main-image">
          </div>
          <div class="main-image-info">
            <h3>Pantalla de Inicio</h3>
            <p>Interfaz de bienvenida que guía a los usuarios hacia la experiencia de realidad aumentada.</p>
            <ul class="feature-list">
              <li>Navegación intuitiva</li>
              <li>Diseño centrado en el usuario</li>
              <li>Acceso rápido a funcionalidades</li>
            </ul>
            <a :href="linkSistema" class="demo-action-button" target="_blank">
              Comenzar Experiencia
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección Desarrollador -->
    <section id="desarrollador" class="developer-section">
      <div class="container">
        <h2 class="section-title">Sobre la Desarrolladora</h2>
        
        <div class="developer-card">
          <div class="developer-avatar">
            <span>👩‍💻</span>
          </div>
          <div class="developer-info">
            <h3>{{ nombreDesarrollador }}</h3>
            <p class="developer-bio">{{ descripcionProyecto }}</p>
            <div class="developer-skills">
              <span class="skill-tag" v-for="(skill, index) in skills" :key="index">{{ skill }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>¿Listo para explorar La Paz?</h2>
          <p>Accede ahora a nuestra plataforma de realidad aumentada</p>
          <a :href="linkSistema" class="cta-button" target="_blank">
            🚀 COMENZAR EXPERIENCIA
          </a>
          <div class="cta-note">
            <p>Serás redirigido a: <strong>http://127.0.0.1:3001/menu.html</strong></p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 Proyecto de Realidad Aumentada para Turismo en La Paz</p>
        <p>Desarrollado por {{ nombreDesarrollador }}</p>
        <p class="footer-link">
          <a :href="linkSistema" target="_blank">Acceder al Sistema AR</a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      nombreProyecto: 'PROYECTO DE REALIDAD AUMENTADA PARA TURISMO EN LA PAZ',
      nombreDesarrollador: 'GABRIELA MICAELA DURAN VILLAFAN',
      descripcionProyecto: 'Sistema innovador que permite a turistas y visitantes acceder a información histórica, contextual y datos curiosos de puntos turísticos de La Paz mediante el reconocimiento de imágenes y realidad aumentada.',
      linkSistema: 'http://127.0.0.1:3001/menu.html',
      locations: [
        { name: 'Calle Linares (Calle de los Paraguas)', status: 'AR Disponible' },
        { name: 'Plaza Principal de San Miguel', status: 'AR Disponible' },
        { name: 'Basílica Nuestra Señora de la Paz', status: 'AR Disponible' }
      ],
      skills: [
        'Realidad Aumentada',
        'Desarrollo Web',
        'Computer Vision',
        'UX/UI Design',
        'JavaScript',
        'Vue.js'
      ]
    }
  },
  mounted() {
    // Smooth scroll SOLO para navegación interna (corregido)
    this.$nextTick(() => {
      const internalLinks = document.querySelectorAll('a.internal-link');
      internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href');
          // Verificar que el targetId sea un selector válido
          if (targetId && targetId.startsWith('#') && targetId.length > 1) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
              targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
              
              // Actualizar la URL sin recargar la página
              history.pushState(null, null, targetId);
            }
          }
        });
      });
    });
  }
}
</script>

<style>
/* Reset y estilos base */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f8fafc;
}

#app {
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Navegación */
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  padding: 15px 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo h2 {
  color: #4a90e2;
  font-size: 1.5rem;
  font-weight: 600;
}

.nav-menu {
  display: flex;
  gap: 30px;
}

.nav-link {
  color: #555;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #4a90e2;
}

.cta-nav {
  background: #4a90e2;
  color: white !important;
  padding: 8px 20px;
  border-radius: 25px;
  transition: all 0.3s ease;
}

.cta-nav:hover {
  background: #357abd;
  transform: translateY(-2px);
}

/* Hero Section */
.hero-section {
  padding: 100px 0 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.hero-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

.hero-content {
  padding-right: 20px;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 15px;
  font-weight: 700;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: #e3f2fd;
  font-weight: 400;
}

.hero-description {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-button {
  display: inline-block;
  background: #ff6b6b;
  color: white;
  padding: 15px 35px;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 50px;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(255, 107, 107, 0.3);
}

.hero-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(255, 107, 107, 0.4);
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-img {
  max-width: 100%;
  height: 600px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
}

.hero-img:hover {
  transform: scale(1.02);
}

/* Demo Section */
.demo-section {
  padding: 80px 0;
  background: white;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 50px;
  color: #2c3e50;
  font-weight: 600;
}

/* Contenedores principales de imágenes */
.main-image-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  margin-bottom: 80px;
  background: #f8f9fa;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.main-image-container.reverse {
  grid-template-columns: 1fr 1fr;
  direction: rtl;
}

.main-image-container.reverse > * {
  direction: ltr;
}

.main-image-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.main-image {
  width: 100%;
  height: 600px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.main-image:hover {
  transform: scale(1.02);
}

.main-image-info {
  padding: 20px;
}

.main-image-info h3 {
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: #2c3e50;
  font-weight: 600;
}

/* Botones de acción en las secciones demo */
.demo-action-button {
  display: inline-block;
  background: #4a90e2;
  color: white;
  padding: 12px 25px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 25px;
  transition: all 0.3s ease;
  margin-top: 20px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.3);
}

.demo-action-button:hover {
  background: #357abd;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(74, 144, 226, 0.4);
}

/* Lista de ubicaciones */
.location-list {
  margin-top: 20px;
}

.location-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #e9ecef;
}

.location-item:last-child {
  border-bottom: none;
}

.location-name {
  font-weight: 500;
  color: #495057;
}

.location-status {
  background: #4a90e2;
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.85rem;
  font-weight: 600;
}

/* Descripción AR */
.ar-description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #6c757d;
  margin-bottom: 15px;
  font-style: italic;
}

.ar-subtitle {
  font-size: 1.2rem;
  font-weight: 600;
  color: #4a90e2;
  text-align: center;
  margin-top: 20px;
}

/* Lista de características */
.feature-list {
  list-style: none;
  margin-top: 20px;
}

.feature-list li {
  padding: 10px 0;
  padding-left: 25px;
  position: relative;
  color: #495057;
}

.feature-list li:before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #4a90e2;
  font-weight: bold;
}

/* Developer Section */
.developer-section {
  padding: 80px 0;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.developer-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 30px;
  align-items: center;
  max-width: 800px;
  margin: 0 auto;
}

.developer-avatar {
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
}

.developer-info h3 {
  font-size: 2rem;
  margin-bottom: 15px;
}

.developer-bio {
  font-size: 1.1rem;
  margin-bottom: 20px;
  line-height: 1.6;
  opacity: 0.9;
}

.developer-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-tag {
  background: rgba(255, 255, 255, 0.2);
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  backdrop-filter: blur(10px);
}

/* CTA Section */
.cta-section {
  padding: 80px 0;
  background: #2c3e50;
  color: white;
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.cta-content p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.cta-button {
  display: inline-block;
  background: #4a90e2;
  color: white;
  padding: 15px 40px;
  font-size: 1.2rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 50px;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(74, 144, 226, 0.3);
}

.cta-button:hover {
  background: #357abd;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(74, 144, 226, 0.4);
}

.cta-note {
  margin-top: 20px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  display: inline-block;
}

.cta-note p {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.8;
}

/* Footer */
.footer {
  background: #1a252f;
  color: white;
  text-align: center;
  padding: 30px 0;
}

.footer p {
  margin: 5px 0;
  opacity: 0.8;
}

.footer-link {
  margin-top: 15px;
}

.footer-link a {
  color: #4a90e2;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-link a:hover {
  color: #357abd;
  text-decoration: underline;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-content {
    padding-right: 0;
  }
  
  .hero-title {
    font-size: 2.2rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .hero-img {
    height: 400px;
  }
  
  .nav-menu {
    display: none;
  }
  
  .main-image-container {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px;
  }
  
  .main-image-container.reverse {
    grid-template-columns: 1fr;
    direction: ltr;
  }
  
  .main-image {
    height: 400px;
  }
  
  .developer-card {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .section-title {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-button {
    padding: 12px 25px;
    font-size: 1rem;
  }
  
  .cta-button {
    padding: 12px 30px;
    font-size: 1.1rem;
  }
  
  .main-image {
    height: 300px;
  }
  
  .hero-img {
    height: 300px;
  }
  
  .demo-action-button {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
}
</style>