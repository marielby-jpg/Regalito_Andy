// Mensajes del bosque - PERSONALIZA ESTOS TEXTOS
const spots = [
    {
        title: "LA SEMILLITA",
        content: "TODA HISTORIA COMIENZA CON ALGO PEQUEÑO, UNA SEMILLA QUE NADIE NOTA... SIN DARME CUENTA ESA SEMILLITA FUE LA PRIMERA VEZ QUE VI TU SONRISA AQUELLA NOCHE, ESE DÍA SEMBRASTE ALGO EN MÍ. LA FORMA EN QUE RÍES HACE QUE TODO SEA MEJOR, Y TU BONDAD ME HACE SENTIR AFORTUNADA DE CONOCERTE. CADA VEZ QUE HABLAMOS, SIENTO QUE EL MUNDO ES UN LUGAR MÁS BONITO."
    },
    {
        title: "LA RAÍZ",
        content: "CON EL TIEMPO EMPECÉ A SENTIR CÓMO CRECÍAN LAS RAÍCES DE TU PRESENCIA EN MI VIDA, CÓMO EMPEZARON A IR CADA VEZ MÁS HONDO, HASTA LLEGAR A UNA PARTE SENSIBLE DE MI INTERIOR QUE NO CONOCÍA Y A LA QUE NO SABÍA QUE PODÍAN LLEGAR. SU ALIMENTO FUE CADA CONVERSACIÓN, CADA RISA COMPARTIDA Y TUS PALABRAS, QUE TIENEN EL PODER DE TRASCENDER KILÓMETROS Y HACERSE SENTIR TAN, PERO TAN CERQUITA, CUALIDAD QUE SÉ QUE NO SOLO ME HA IMPACTADO A MÍ, SINO TAMBIÉN A QUIENES ESTÁN A TU ALREDEDOR. ERES COMO UN SOLECITO... AFORTUNADOS LOS QUE RECIBEN TU CALOR DE CERQUITA, PERO MÁS AFORTUNADA YO, QUE ESTANDO LEJOS ME LLEGA Y ME HACE SENTIR TAN ESPECIAL."
    },
    {
        title: "LAS RAMITAS",
        content: "¨CUANDO LAS RAÍCES SON FIRMES, EL ÁRBOL SE ATREVE A CRECER SIN MIEDO¨. SIN MIEDO EMPEZÓ A CRECER ESTE ARBOLITO EN MI CORAZÓN QUE LLEVA TU NOMBRE, HAS SABIDO CUIDARLO Y AHORA ESTÁ GRANDECITO. YA NO ES UNA MATITA: YA TIENE TRONCO, TIENE FORMA, Y MUY CLARA. CONTIGO, EL TIEMPO SE SIENTE LIGERO, COMO SI CRECER NO DOLIERA. CADA INSTANTE A TU LADO ES UN TESORO QUE ATESORO."
    },
    {
        title: "EL FRUTO <3",
        content: "LOS ÁRBOLES NO DECIDEN CUÁNDO DAR FRUTO, SOLO CRECEN… Y UN DÍA OCURRE. TÚ ME HACES QUERER DAR LO MEJOR; ME HAS INSPIRADO Y ALENTADO, ANDY. EL FRUTO DE ESTE ARBOLITO SON LAS GANAS DE DAR TODO LO BONITO QUE TENGO POR DENTRO, AUN CUANDO EN EL PASADO FUE RECHAZADO Y A VECES ME DA MIEDO MOSTRAR ESA PARTE DE MÍ. ME HACES QUERER SER MEJOR PERSONA, UN SER MÁS AUTÉNTICO Y BUENO."
    }
];

// Variables globales
let currentSpot = 0;
const totalSpots = spots.length;

// Crear nieve
function createSnow() {
    const snowContainer = document.getElementById('snow-container');
    const snowflakeCount = 50;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDelay = Math.random() * 3 + 's';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.fontSize = (Math.random() * 1 + 0.5) + 'em';
        snowContainer.appendChild(snowflake);
    }
}

// Cambiar de pantalla
function switchScreen(hideScreen, showScreen) {
    document.getElementById(hideScreen).classList.remove('active');
    document.getElementById(showScreen).classList.add('active');
}

// Actualizar progreso
function updateProgress() {
    const progressPercent = ((currentSpot + 1) / totalSpots) * 100;
    document.getElementById('progress-fill').style.width = progressPercent + '%';
    document.getElementById('current-spot').textContent = currentSpot + 1;
}

// Mostrar mensaje actual
function showMessage() {
    const message = spots[currentSpot];
    const messageContainer = document.getElementById('message-container');
    const messageTitle = document.getElementById('message-title');
    const messageContent = document.getElementById('message-content');
    const nextBtn = document.getElementById('next-btn');
    
    // Actualizar contenido
    messageTitle.textContent = message.title;
    messageContent.textContent = message.content;
    
    // Cambiar estilo si es el último mensaje
    if (currentSpot === totalSpots - 1) {
        messageContainer.classList.add('final-message-box');
        nextBtn.textContent = 'SORPRESAAA';
        nextBtn.style.background = '#7c3aed';
    } else {
        messageContainer.classList.remove('final-message-box');
        nextBtn.textContent = 'SIGUIENTE ►';
        nextBtn.style.background = '#16a34a';
    }
    
    // Actualizar progreso
    updateProgress();
    
    // Animación de entrada
    messageContainer.style.opacity = '0';
    messageContainer.style.transform = 'scale(0.9)';
    setTimeout(() => {
        messageContainer.style.transition = 'all 0.5s ease';
        messageContainer.style.opacity = '1';
        messageContainer.style.transform = 'scale(1)';
    }, 100);
}

// Reproducir sonido de click (opcional - puedes agregar archivos de audio)
function playClickSound() {
    // Aquí puedes agregar un sonido 8-bit si quieres
    // const audio = new Audio('click.mp3');
    // audio.play();
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Crear la nieve
    //reateSnow();
    
    // Total de spots en el contador
    document.getElementById('total-spots').textContent = totalSpots;
    
    // Botón START
    document.getElementById('start-btn').addEventListener('click', function() {
        playClickSound();
        switchScreen('intro-screen', 'forest-screen');
        showMessage();
    });
    
    // Botón SIGUIENTE/VER REGALO
    document.getElementById('next-btn').addEventListener('click', function() {
        playClickSound();
        
        if (currentSpot < totalSpots - 1) {
            currentSpot++;
            showMessage();
        } else {
            // Ir a la pantalla final
            switchScreen('forest-screen', 'final-screen');
        }
    });
    
    // Botón DESCARGAR
    document.getElementById('download-btn').addEventListener('click', function() {
        playClickSound();
        
        // Crear un enlace temporal para descargar la imagen
        const link = document.createElement('a');
        link.href = 'fotito.png'; // CAMBIA ESTO por la ruta de tu imagen
        link.download = 'regalito.png'; // Nombre del archivo al descargar
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Efecto visual al descargar
        const btn = document.getElementById('download-btn');
        const originalText = btn.textContent;
        btn.textContent = '✓ DESCARGADO';
        btn.style.background = '#16a34a';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '#dc2626';
        }, 2000);
    });
    
    // Controles de teclado (opcional)
    document.addEventListener('keydown', function(e) {
        // Enter o Espacio en la pantalla de inicio
        if (e.key === 'Enter' || e.key === ' ') {
            if (document.getElementById('intro-screen').classList.contains('active')) {
                document.getElementById('start-btn').click();
            }
        }
        
        // Flecha derecha para siguiente
        if (e.key === 'ArrowRight') {
            if (document.getElementById('forest-screen').classList.contains('active')) {
                document.getElementById('next-btn').click();
            }
        }
    });
});

// Efecto de parpadeo en el título (opcional)
setInterval(() => {
    const glitchElements = document.querySelectorAll('.glitch');
    glitchElements.forEach(el => {
        if (Math.random() > 0.95) {
            el.style.textShadow = '3px 3px 0 #f87171, -1px -1px 0 #000';
            setTimeout(() => {
                el.style.textShadow = '3px 3px 0 #22c55e, -1px -1px 0 #000';
            }, 50);
        }
    });
}, 100);

// 🌟 Crear luciérnagas
function createFireflies() {
    const container = document.getElementById('fireflies');
    const count = 20;

    for (let i = 0; i < count; i++) {
        const firefly = document.createElement('div');
        firefly.classList.add('firefly');

        firefly.style.left = Math.random() * 100 + '%';
        firefly.style.top = Math.random() * 100 + '%';

        firefly.style.animationDuration =
            `${Math.random() * 10 + 8}s, ${Math.random() * 3 + 2}s`;

        firefly.style.setProperty('--dx', Math.random());
        firefly.style.setProperty('--dy', Math.random());

        container.appendChild(firefly);
    }
}

//botón atras
document.getElementById('back-btn').addEventListener('click', function() {
    playClickSound();

    if (currentSpot > 0) {
        currentSpot--;
        showMessage();
    } else {
        // Volver al inicio
        currentSpot = 0;
        switchScreen('forest-screen', 'intro-screen');
    }
});

//boton reiniciar
document.getElementById('home-btn').addEventListener('click', function() {
    playClickSound();

    currentSpot = 0;
    switchScreen('final-screen', 'intro-screen');
});



document.addEventListener('DOMContentLoaded', () => {
    createFireflies();
});

if (e.key === 'ArrowLeft') {
    if (document.getElementById('forest-screen').classList.contains('active')) {
        document.getElementById('back-btn').click();
    }
}
