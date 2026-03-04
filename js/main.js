// --- VARIABLES GLOBALES ---
let carrito = JSON.parse(localStorage.getItem("carritoHardware")) || [];
const contenedorProductos = document.getElementById("grilla-productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCompra = document.getElementById("total-compra");
const btnComprar = document.getElementById("btn-comprar");

// --- 1. CARGA ASÍNCRONA DE DATOS (Fetch) ---
const cargarProductos = async () => {
    try {
        const respuesta = await fetch('./data/productos.json');
        const productos = await respuesta.json();
        renderizarProductos(productos);
    } catch (error) {
        // Uso de SweetAlert en lugar de alert()
        Swal.fire({
            icon: 'error',
            title: 'Error de conexión',
            text: 'No se pudieron cargar los productos.'
        });
    }
};

// --- 2. RENDERIZADO DINÁMICO (DOM) ---
const renderizarProductos = (productos) => {
    productos.forEach(producto => {
        const div = document.createElement("div");
        div.className = "producto-card";
        div.innerHTML = `
            <img src="${producto.img}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <button onclick="agregarAlCarrito(${producto.id}, '${producto.nombre}', ${producto.precio})">Agregar</button>
        `;
        contenedorProductos.appendChild(div);
    });
};

// --- 3. GESTIÓN DEL CARRITO ---
window.agregarAlCarrito = (id, nombre, precio) => {
    carrito.push({ id, nombre, precio });
    actualizarCarrito();
    
    // Notificación con Toastify
    Toastify({
        text: `${nombre} agregado al carrito`,
        duration: 2000,
        gravity: "bottom",
        position: "right",
        style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
    }).showToast();
};

const actualizarCarrito = () => {
    listaCarrito.innerHTML = "";
    let total = 0;
    
    carrito.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.nombre} - $${item.precio} <button onclick="eliminarDelCarrito(${index})">X</button>`;
        listaCarrito.appendChild(li);
        total += item.precio;
    });
    
    totalCompra.textContent = `Total: $${total}`;
    localStorage.setItem("carritoHardware", JSON.stringify(carrito));
};

window.eliminarDelCarrito = (indice) => {
    carrito.splice(indice, 1);
    actualizarCarrito();
};

// --- 4. CHECKOUT ---
btnComprar.addEventListener("click", () => {
    if (carrito.length === 0) {
        Swal.fire('Carrito vacío', 'Agrega componentes antes de comprar.', 'warning');
        return;
    }

    const nombre = document.getElementById("nombre-cliente").value;
    
    // Simulamos el proceso de compra
    Swal.fire({
        title: `¿Confirmar compra, ${nombre}?`,
        text: `El total es de ${totalCompra.textContent}`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí, comprar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire('¡Compra exitosa!', 'Tus componentes están en camino.', 'success');
            carrito = []; // Vaciamos el array
            actualizarCarrito(); // Limpiamos la vista y el storage
        }
    });
});

// --- INICIO DE LA APLICACIÓN ---
cargarProductos();
actualizarCarrito(); // Para recuperar el carrito del localStorage si existe