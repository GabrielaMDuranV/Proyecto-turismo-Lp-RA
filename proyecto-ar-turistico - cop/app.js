class ARTourApp {
    constructor() {
        this.scene = null;
        this.isCameraActive = false;
        this.currentStream = null;
        this.selectedPlace = null;
        this.clickCount = 0;
        this.currentBubble = null;
        this.lastClickPosition = { x: 0, y: 0 };
        
        this.initializeApp();
    }

    initializeApp() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupApp());
        } else {
            this.setupApp();
        }
    }

    setupApp() {
        this.bindElements();
        this.getSelectedPlace();
        this.checkEnvironment();
        this.bindEvents();
    }

    getSelectedPlace() {
        const urlParams = new URLSearchParams(window.location.search);
        this.selectedPlace = urlParams.get('place');
        
        if (!this.selectedPlace && !window.location.href.includes('menu.html')) {
            window.location.href = 'menu.html';
            return;
        }
    }

    bindElements() {
        this.elements = {
            scene: document.getElementById('scene'),
            loading: document.getElementById('loading'),
            cameraPermission: document.getElementById('camera-permission'),
            startCameraBtn: document.getElementById('start-camera'),
            instructions: document.getElementById('instructions'),
            floatingInfo: document.getElementById('floating-info'),
            floatingTitle: document.getElementById('floating-title'),
            floatingText: document.getElementById('floating-text'),
            closeFloatingInfo: document.getElementById('close-floating-info'),
            hideInstructionsBtn: document.getElementById('hide-instructions')
        };
    }

    checkEnvironment() {
        const isSecure = window.location.protocol === 'https:' || 
                        window.location.hostname === 'localhost' || 
                        window.location.hostname === '127.0.0.1';

        if (!isSecure) {
            this.showError('Se requiere conexión segura (HTTPS).<br>Usa localhost o despliega en HTTPS.');
            return;
        }

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            this.showError('Tu navegador no soporta acceso a la cámara.<br>Usa Chrome o Safari en dispositivo móvil.');
            return;
        }

        this.elements.cameraPermission.classList.remove('hidden');
    }

    showError(message) {
        this.elements.cameraPermission.innerHTML = `
            <div class="permission-content error">
                <div class="error-icon">X</div>
                <h3>Configuración Requerida</h3>
                <p>${message}</p>
                <button onclick="location.reload()" class="permission-btn">Reintentar</button>
            </div>
        `;
        this.elements.cameraPermission.classList.remove('hidden');
    }

    bindEvents() {
        this.elements.startCameraBtn.addEventListener('click', () => this.initializeCamera());
        this.elements.closeFloatingInfo.addEventListener('click', () => this.hideFloatingInfo());
        this.elements.hideInstructionsBtn.addEventListener('click', () => this.hideInstructions());
        
        // Evento para capturar clics en toda la escena
        document.addEventListener('click', (e) => this.handleSceneClick(e));
    }

    async initializeCamera() {
        console.log('Inicializando cámara...');
        
        this.elements.loading.classList.remove('hidden');
        this.elements.cameraPermission.classList.add('hidden');

        try {
            await this.requestCameraPermission();
            await new Promise(resolve => setTimeout(resolve, 500));
            await this.initializeARScene();
            this.showInstructions();
            
        } catch (error) {
            console.error('Error al inicializar cámara:', error);
            this.showError(`Error al acceder a la cámara: ${error.message}`);
        } finally {
            this.elements.loading.classList.add('hidden');
        }
    }

    async requestCameraPermission() {
        return new Promise(async (resolve, reject) => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: 'environment',
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                        frameRate: { ideal: 30 }
                    },
                    audio: false
                });

                console.log('✅ Permiso de cámara concedido');
                this.currentStream = stream;
                resolve(stream);
                
            } catch (error) {
                console.log('Cámara trasera falló, intentando frontal...');
                
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({
                        video: {
                            facingMode: 'user',
                            width: { ideal: 1280 },
                            height: { ideal: 720 }
                        },
                        audio: false
                    });

                    this.currentStream = stream;
                    resolve(stream);
                    
                } catch (fallbackError) {
                    reject(new Error('No se pudo acceder a ninguna cámara'));
                }
            }
        });
    }

    initializeARScene() {
        return new Promise((resolve) => {
            console.log('🎬 Inicializando escena AR...');
            
            this.hideAllMarkers();
            
            if (this.selectedPlace) {
                const marker = document.getElementById(`${this.selectedPlace}-marker`);
                if (marker) {
                    marker.setAttribute('visible', 'true');
                }
            }
            
            this.elements.scene.classList.remove('hidden');
            this.setupSceneEvents();
            
            this.elements.scene.addEventListener('loaded', () => {
                console.log('✅ Escena AR cargada correctamente');
                resolve();
            });

            setTimeout(() => {
                console.log('Timeout de carga de escena');
                resolve();
            }, 3000);
        });
    }

    hideAllMarkers() {
        const markers = document.querySelectorAll('a-marker');
        markers.forEach(marker => {
            marker.setAttribute('visible', 'false');
        });
    }

    setupSceneEvents() {
        const markers = document.querySelectorAll('a-marker');
        
        markers.forEach(marker => {
            marker.addEventListener('markerFound', () => {
                console.log('Marcador detectado');
                this.updateInstructionsForMarker();
                this.resetClickCycle();
            });

            marker.addEventListener('markerLost', () => {
                console.log('Buscando marcador...');
                this.hideFloatingInfo();
                this.hideBubble();
            });
        });
    }

    handleSceneClick(event) {
        // Solo procesar clics si la escena está activa y hay un marcador visible
        if (this.elements.scene.style.display === 'none') return;
        
        // Obtener posición del clic relativa a la ventana
        this.lastClickPosition = {
            x: (event.clientX / window.innerWidth) * 2 - 1,
            y: -(event.clientY / window.innerHeight) * 2 + 1
        };

        this.showNextInfo();
    }

    showNextInfo() {
        if (!this.selectedPlace) return;

        // Incrementar contador de clics (cíclico 0-1-2-0...)
        this.clickCount = (this.clickCount + 1) % 3;
        
        // Obtener información según el contador
        const infoTypes = ['historia', 'epoca', 'curioso'];
        const currentInfoType = infoTypes[this.clickCount];
        const infoKey = `${this.selectedPlace}-${currentInfoType}`;
        
        const infoData = this.getInfoData()[infoKey];
        if (!infoData) return;

        // Mostrar burbuja en AR
        this.showBubble(infoData);
        
        // Mostrar panel flotante
        this.showFloatingInfo(infoData);
        
        // Actualizar indicadores
        this.updateIndicators();
    }

    showBubble(infoData) {
        // Ocultar burbuja anterior
        this.hideBubble();
        
        // Crear o mostrar burbuja en la posición del clic
        const bubbleId = `${this.selectedPlace}-bubble`;
        this.currentBubble = document.getElementById(bubbleId);
        
        if (this.currentBubble) {
            // Posicionar burbuja en coordenadas 3D (aproximación)
            const x = this.lastClickPosition.x * 0.5;
            const y = this.lastClickPosition.y * 0.5;
            const z = -1; // Por delante del marcador
            
            this.currentBubble.setAttribute('position', `${x} ${y} ${z}`);
            this.currentBubble.setAttribute('visible', 'true');
            
            // Actualizar emoji/texto de la burbuja
            const textElement = document.getElementById(`${this.selectedPlace}-text`);
            if (textElement && infoData.emoji) {
                textElement.setAttribute('value', infoData.emoji);
            }
        }
    }

    hideBubble() {
        if (this.currentBubble) {
            this.currentBubble.setAttribute('visible', 'false');
        }
    }

    showFloatingInfo(infoData) {
        this.elements.floatingTitle.textContent = infoData.title;
        this.elements.floatingText.innerHTML = `<p>${infoData.text}</p>`;
        this.elements.floatingInfo.classList.remove('hidden');
        
        // Efecto de aparición
        setTimeout(() => {
            this.elements.floatingInfo.style.transform = 'translateY(0)';
            this.elements.floatingInfo.style.opacity = '1';
        }, 50);
    }

    hideFloatingInfo() {
        this.elements.floatingInfo.style.transform = 'translateY(100%)';
        this.elements.floatingInfo.style.opacity = '0';
        
        setTimeout(() => {
            this.elements.floatingInfo.classList.add('hidden');
        }, 300);
    }

    updateIndicators() {
        const dots = document.querySelectorAll('.indicator-dot');
        dots.forEach((dot, index) => {
            if (index === this.clickCount) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    resetClickCycle() {
        this.clickCount = -1; 
        this.hideBubble();
        this.hideFloatingInfo();
    }

    updateInstructionsForMarker() {
        const placeNames = {
            'plaza-murillo': 'Plaza Murillo',
            'calle-linares': 'Calle Linares', 
            'plaza-san-miguel': 'Plaza San Miguel',
            'basilica-nuestra-senora': 'Basílica Nuestra Señora',
            'palacio-gobierno': 'Palacio de Gobierno',
            'basilica-san-francisco': 'Basílica de San Francisco'
        };

        const placeName = placeNames[this.selectedPlace] || 'el lugar';
        
        this.elements.instructions.querySelector('h3').textContent = `¡${placeName} Detectado!`;
        this.elements.instructions.querySelector('p').innerHTML = 'Toca en cualquier parte de la imagen<br>para descubrir información';
    }

    showInstructions() {
        const placeNames = {
            'plaza-murillo': 'la imagen de Plaza Murillo',
            'calle-linares': 'la imagen de Calle Linares',
            'plaza-san-miguel': 'la imagen de Plaza San Miguel', 
            'basilica-nuestra-senora': 'la imagen de Basílica Nuestra Señora',
            'palacio-gobierno': 'la imagen de Palacio de Gobierno',
            'basilica-san-francisco': 'la imagen de Basílica de San Francisco'
        };

        const placeName = placeNames[this.selectedPlace] || 'la imagen del lugar';
        
        this.elements.instructions.querySelector('h3').textContent = `🔍 Explora ${this.getPlaceDisplayName()}`;
        this.elements.instructions.querySelector('p').innerHTML = `Apunta la cámara hacia ${placeName}<br>y toca en cualquier parte para descubrir información`;
        
        this.elements.instructions.classList.remove('hidden');
        
        setTimeout(() => {
            this.hideInstructions();
        }, 5000);
    }

    getPlaceDisplayName() {
        const names = {
            'plaza-murillo': 'Plaza Murillo',
            'calle-linares': 'Calle Linares',
            'plaza-san-miguel': 'Plaza San Miguel',
            'basilica-nuestra-senora': 'Basílica Nuestra Señora',
            'palacio-gobierno': 'Palacio de Gobierno',
            'basilica-san-francisco': 'Basílica de San Francisco'
        };
        return names[this.selectedPlace] || 'el lugar';
    }

    hideInstructions() {
        this.elements.instructions.classList.add('hidden');
    }

    getInfoData() {
        return {
            // Plaza Murillo
            'plaza-murillo-historia': {
                title: '📖 Historia - Plaza Murillo',
                text: 'Esta plaza debe su nombre a Pedro Domingo Murillo, mártir de la Revolución del 16 de julio de 1809. Rodeada por la Catedral Metropolitana, el Palacio de Gobierno y el Palacio Legislativo, ha sido escenario de protestas, celebraciones y cambios políticos por más de dos siglos.',
                emoji: '📖'
            },
            'plaza-murillo-epoca': {
                title: '⏳ Época - Plaza Murillo',
                text: '<strong>Época:</strong> Colonial y republicana<br><br>La plaza ha presenciado la transformación de La Paz desde la época colonial hasta la actualidad, manteniéndose como el centro neurálgico de la vida política y social boliviana.',
                emoji: '⏳'
            },
            'plaza-murillo-curioso': {
                title: '💡 Dato Curioso - Plaza Murillo',
                text: '<strong>Dato curioso:</strong> La estatua central de Murillo fue colocada en 1909, centenario de la revolución paceña. Cada detalle de la plaza cuenta una historia de lucha y libertad.',
                emoji: '💡'
            },

            // Calle Linares 
            'calle-linares-historia': {
                title: '📖 Historia - Calle Linares',
                text: 'Esta callejuela del casco antiguo se ha transformado en un ícono fotográfico gracias a su techo de paraguas multicolores. Antigua zona de comercio tradicional, hoy conecta el mercado de las brujas con el arte urbano y la cultura joven.',
                emoji: '📖'
            },
            'calle-linares-epoca': {
                title: '⏳ Época - Calle Linares',
                text: '<strong>Época:</strong> Intervención contemporánea (2010+)<br><br>Lo que antes era un pasaje comercial tradicional se convirtió en una galería de arte al aire libre que combina tradición y modernidad.',
                emoji: '⏳'
            },
            'calle-linares-curioso': {
                title: '💡 Dato Curioso - Calle Linares',
                text: '<strong>Dato curioso:</strong> Los paraguas se cambian según la época del año: brillantes en verano, cálidos en invierno. Esta intervención artística ha revitalizado completamente la zona.',
                emoji: '💡'
            },

            // Plaza San Miguel 
            'plaza-san-miguel-historia': {
                title: '📖 Historia - Plaza San Miguel',
                text: 'En el barrio de San Miguel, esta plaza conserva el aire tradicional paceño. Rodeada de casonas antiguas y la iglesia del mismo nombre, es un remanso de tranquilidad lejos del bullicio del centro.',
                emoji: '📖'
            },
            'plaza-san-miguel-epoca': {
                title: '⏳ Época - Plaza San Miguel',
                text: '<strong>Época:</strong> Siglo XX<br><br>Esta plaza representa la expansión urbana de La Paz hacia zonas residenciales, manteniendo el encanto y la calma de los barrios tradicionales.',
                emoji: '⏳'
            },
            'plaza-san-miguel-curioso': {
                title: '💡 Dato Curioso - Plaza San Miguel',
                text: '<strong>Dato curioso:</strong> Aquí se filmaban escenas de telenovelas bolivianas en los años 80. La plaza ha sido testigo de la vida cotidiana de generaciones de paceños.',
                emoji: '💡'
            },

            // Basílica Nuestra Señora 
            'basilica-nuestra-senora-historia': {
                title: '📖 Historia - Basílica Nuestra Señora',
                text: 'Construida entre 1930 y 1948, esta basílica de estilo neoclásico alberga la imagen de la Virgen de La Paz, patrona de la ciudad. Sus vitrales representan pasajes bíblicos y su cúpula es visible desde varios puntos de la ciudad.',
                emoji: '📖'
            },
            'basilica-nuestra-senora-epoca': {
                title: '⏳ Época - Basílica Nuestra Señora',
                text: '<strong>Época:</strong> Siglo XX<br><br>Representa la arquitectura religiosa moderna de La Paz, combinando elementos tradicionales con nuevas técnicas constructivas.',
                emoji: '⏳'
            },
            'basilica-nuestra-senora-curioso': {
                title: '💡 Dato Curioso - Basílica Nuestra Señora',
                text: '<strong>Dato curioso:</strong> Fue elevada a basílica menor por el Papa Pío XII en 1948, reconociendo su importancia religiosa y arquitectónica.',
                emoji: '💡'
            },

            // Palacio de Gobierno 
            'palacio-gobierno-historia': {
                title: '📖 Historia - Palacio de Gobierno',
                text: 'Sede del poder ejecutivo de Bolivia, debe su apodo "Palacio Quemado" a los incendios que sufrió en el siglo XIX. Reconstruido en varias ocasiones, combina estilos neoclásico y barroco.',
                emoji: '📖'
            },
            'palacio-gobierno-epoca': {
                title: '⏳ Época - Palacio de Gobierno',
                text: '<strong>Época:</strong> Siglo XIX (original)<br><br>Frente a él se vivieron momentos clave como la renuncia de presidentes y protestas históricas que marcaron el rumbo del país.',
                emoji: '⏳'
            },
            'palacio-gobierno-curioso': {
                title: '💡 Dato Curioso - Palacio de Gobierno',
                text: '<strong>Dato curioso:</strong> El cambio de guardia se realiza los jueves y domingos al mediodía, un espectáculo que atrae a turistas y locales.',
                emoji: '💡'
            },

            // Basílica San Francisco 
            'basilica-san-francisco-historia': {
                title: '📖 Historia - Basílica San Francisco',
                text: 'Este templo del siglo XVIII es un ejemplo de la fusión entre el arte español y la simbología indígena. Su fachada de piedra tallada muestra flora, fauna y figuras andinas.',
                emoji: '📖'
            },
            'basilica-san-francisco-epoca': {
                title: '⏳ Época - Basílica San Francisco',
                text: '<strong>Época:</strong> Colonial (1743-1753)<br><br>Fue centro de reunión durante rebeliones coloniales y testigo del sincretismo cultural que define a Bolivia.',
                emoji: '⏳'
            },
            'basilica-san-francisco-curioso': {
                title: '💡 Dato Curioso - Basílica San Francisco',
                text: '<strong>Dato curioso:</strong> En su interior hay un museo con arte sacro y catacumbas que muestran la historia religiosa de la ciudad.',
                emoji: '💡'
            }
        };
    }

    cleanup() {
        if (this.currentStream) {
            this.currentStream.getTracks().forEach(track => track.stop());
        }
    }
}

// Inicializar la aplicación
const app = new ARTourApp();

// Limpieza al cerrar la página
window.addEventListener('beforeunload', () => app.cleanup());
window.addEventListener('pagehide', () => app.cleanup());