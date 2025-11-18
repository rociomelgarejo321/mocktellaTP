const productos = [
  { id: 1, nombre: "Proteína Tropical", img: "./images/m7.jpg", alt: "Proteína Tropical Mocktella", descripcion: "Proteína refrescante con una mezcla tropical de mango, piña y maracuyá. 25g de proteína aislada, sin azúcar.", precio: "$19.999" },
  { id: 2, nombre: "Proteína Avellana", img: "./images/m2.jpg", alt: "Proteína Avellana Mocktella", descripcion: "Proteína cremosa con un sabor suave a avellanas tostadas. 25g de proteína aislada, sin azúcar y textura ligera.", precio: "$18.499" },
  { id: 3, nombre: "Barra de Chocolate", img: "./images/m9.jpg", alt: "Barra de Chocolate Mocktella", descripcion: "Barra de chocolate con intenso sabor a cacao y 18g de proteína. Textura suave, sin azúcar agregada.", precio: "$5.299" },
  { id: 4, nombre: "Barrita Mantequilla de Maní", img: "./images/m11.jpg", alt: "Barrita Maní Mocktella", descripcion: "Barrita de proteína con el clásico sabor a mantequilla de maní con 20g de proteína. Cremosa y sin azúcares añadidos.", precio: "$5.299" },
  { id: 5, nombre: "Barrita Manzana Verde", img: "./images/m12.jpg", alt: "Barrita Manzana Verde Mocktella", descripcion: "Barrita crocante con sabor a manzana verde. 15g de proteína, sin gluten y con fibra natural.", precio: "$4.999" },
  { id: 6, nombre: "Barrita Chocolate y Maní", img: "./images/m13.jpg", alt: "Barrita Chocolate y Maní Mocktella", descripcion: "Barrita de proteína con chocolate y maní. 20g de proteína, textura crocante y sabor intenso.", precio: "$5.599" }
];

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"), 10);
const producto = productos.find(p => p.id === id);
const cont = document.getElementById("info-producto");

if (producto) {
  cont.innerHTML = `
    <div class="detalle-card">
      <div class="detalle-header">
        <h1>${producto.nombre}</h1>
        <span class="precio">${producto.precio}</span>
      </div>
      <img src="${producto.img}" alt="${producto.alt}">
      <p>${producto.descripcion}</p>
      <a href="#" class="boton-adquirir">Adquirir</a>
      <br>
      <a href="productos.html" class="volver">&#x2190; Volver a productos</a>
    </div>
  `;

  document.querySelector(".boton-adquirir").addEventListener("click", () => {
    alert("¡Producto adquirido!");
  });

} else {
  cont.innerHTML = `<p>Producto no encontrado.</p>`;
}
