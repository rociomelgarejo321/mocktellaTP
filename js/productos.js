
const productos = [
  {
    id: 1,
    nombre: "Proteína Tropical",
    img: "./images/m7.jpg",
    alt: "Proteína Tropical Mocktella",
    descripcion:
      "Proteína refrescante con una mezcla tropical de mango, piña y maracuyá. 25g de proteína aislada, sin azúcar, ideal para después de entrenar o como snack."
  },
  {
    id: 2,
    nombre: "Proteína Avellana",
    img: "./images/m2.jpg",
    alt: "Proteína Avellana Mocktella",
    descripcion:
      "Proteína cremosa con un sabor suave a avellanas tostadas. 25g de proteína aislada, sin azúcar y textura ligera."
  },
  {
    id: 3,
    nombre: "Barra de Chocolate",
    img: "./images/m9.jpg",
    alt: "Barra de Chocolate Mocktella",
    descripcion:
      "Barra de chocolate con intenso sabor a cacao y 18g de proteína. Textura suave, sin azúcar agregada y perfecta para calmar antojos sin salirte de tu plan."
  },
  {
    id: 4,
    nombre: "Barrita Mantequilla",
    img: "./images/m11.jpg",
    alt: "Barrita Mantequilla de Maní Mocktella",
    descripcion:
      "Barrita de proteína con el clásico sabor a mantequilla de maní con 20g de proteína. Cremosa, saciante y sin azúcares añadidos."
  },
  {
    id: 5,
    nombre: "Barrita Manzana Verde",
    img: "./images/m12.jpg",
    alt: "Barrita Manzana Verde Mocktella",
    descripcion:
      "Barrita crocante con sabor a manzana verde. 15g de proteína, sin gluten y con fibra natural. Ideal para llevar y recargar energía en cualquier momento."
  },
  {
    id: 6,
    nombre: "Barrita Chocolate y Maní",
    img: "./images/m13.jpg",
    alt: "Barrita Chocolate y Maní Mocktella",
    descripcion:
      "Barrita de proteína con una combinación irresistible de chocolate y maní. 20g de proteína, textura crocante y sabor intenso."
  }
];

const contenedor = document.getElementById("productos-container");
let html = "";

productos.forEach(p => {
  html += `
    <div class="producto">
      <p class="nombresProductos">${p.nombre}</p>
      <a href="detalle.html?id=${p.id}">
        <img src="${p.img}" alt="${p.alt}">
      </a>
      <div class="boton-toggle" data-id="${p.id}">
        Mostrar descripción
      </div>
      <p class="descripcion" id="desc-${p.id}" style="display:none">
        ${p.descripcion}
      </p>
    </div>
  `;
});

contenedor.innerHTML = html;


contenedor.addEventListener("click", e => {
  if (e.target.classList.contains("boton-toggle")) {
    const id = e.target.dataset.id;
    const desc = document.getElementById(`desc-${id}`);
    const visible = desc.style.display === "block";
    desc.style.display = visible ? "none" : "block";
    e.target.textContent = visible ? "Mostrar descripción" : "Ocultar descripción";
  }
});
