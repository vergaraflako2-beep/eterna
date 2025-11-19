document.querySelectorAll('.comprar').forEach((btn) => {
  btn.addEventListener('click', function() {
    const producto = this.closest('.producto'); // Contenedor del producto
    const imagen = producto.querySelector('img').src; // Imagen del producto
    const precio = producto.querySelector('p').innerText; // Precio del producto
    const descripcion = producto.querySelector('img').alt; // Descripción (el texto en alt de la imagen)

    // Insertar imagen, precio y descripción en el modal
    document.getElementById('modal-img').src = imagen;
    document.getElementById('modal-precio').innerText = precio;
    document.getElementById('modal-descripcion').innerText = descripcion;

    // Mostrar el modal
    document.getElementById('modal').style.display = 'block';
  });
});

// Cerrar el modal
document.getElementById('modal-close').addEventListener('click', function() {
  document.getElementById('modal').style.display = 'none';
});

// Cerrar el modal al hacer clic fuera
window.onclick = function(event) {
  if (event.target === document.getElementById('modal')) {
    document.getElementById('modal').style.display = 'none';
  }
};

