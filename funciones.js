// ANIMACIÓN: Mover y resaltar productos al pasar el mouse
const productosAnimados = document.querySelectorAll('.producto-animado');

productosAnimados.forEach(producto => {
    // Al pasar el mouse
    producto.addEventListener('mouseover', () => {
        producto.style.transform = 'scale(1.2) rotate(5deg)';
        producto.style.backgroundColor = '#e65100';
    });

    // Al quitar el mouse
    producto.addEventListener('mouseout', () => {
        producto.style.transform = 'scale(1) rotate(0deg)';
        producto.style.backgroundColor = '#f9a825';
    });
});

// ANIMACIÓN: Cambiar color del título automáticamente
const tituloAnimacion = document.getElementById('titulo-animacion');
if (tituloAnimacion) {
    setInterval(() => {
        const colores = ['#f9a825', '#e65100', '#8d6e63', '#f57f17'];
        const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
        tituloAnimacion.style.color = colorAleatorio;
    }, 1000); // Cambia cada segundo
}


//carrusel
// Array con las imágenes para el carrusel
let imagenesCarrusel = ["./imagenes/arbol.jpg", "./imagenes/mango1.jpg", "./imagenes/mango2.jpg",];
let indiceActual = 0;

// Función para mostrar imagen anterior
function anteriorImagen() {
    indiceActual--;
    if (indiceActual < 0) {
        indiceActual = imagenesCarrusel.length - 1;
    }
    document.getElementById("imagen-carrusel").src = imagenesCarrusel[indiceActual];
}

// Función para mostrar imagen siguiente
function siguienteImagen() {
    indiceActual++;
    if (indiceActual >= imagenesCarrusel.length) {
        indiceActual = 0;
    }
    document.getElementById("imagen-carrusel").src = imagenesCarrusel[indiceActual];
}

// Cambio automático cada 4 segundos
setInterval(siguienteImagen, 4000);


