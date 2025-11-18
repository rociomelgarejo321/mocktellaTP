const recetas = [
  {
    title: 'Mocktella Sunrise',
    ingredientes: [
      '1 scoop de proteína Mocktella sabor piña o frutilla',
      '150 ml de leche vegetal (almendra, coco o avena)',
      '½ banana',
      '1 rodaja de ananá natural',
      '1 cucharadita de coco rallado',
      'Hielo a gusto',
      'Topping: crema vegetal, cereza y rodaja de piña'
    ],
    preparacion:
      'Licuá todos los ingredientes hasta que quede bien cremoso. Servilo en un vaso largo, decoralo con crema, fruta ¡y disfrutalo al sol!',
    img: './images/mocktella.jpg',
    alt: 'Mocktella Sunrise'
  },
  {
    title: 'Mocktella Berry Night',
    ingredientes: [
      '1 scoop de Mocktella sabor frutos rojos',
      '100 ml de agua bien fría',
      '1 puñado de arándanos y frambuesas',
      '½ limón exprimido',
      '1 cucharadita de semillas de chía (opcional)',
      'Hielo picado',
      'Topping: frutos rojos y hojas de menta'
    ],
    preparacion:
      'Agitá todos los ingredientes en una coctelera, serví en una copa con estilo y decorá con frutillas, menta y buena vibra nocturna.',
    img: './images/berry.jpg',
    alt: 'Mocktella Berry Night'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const cont = document.getElementById('recetas-container');
  let htmlRecetas = '';

  for (let i = 0; i < recetas.length; i++) {
    const r = recetas[i];
    htmlRecetas += `<div class="receta${ r.title.includes('Night') ? ' noche' : '' }">`;
    htmlRecetas += `<h3>${ r.title }</h3>`;
    htmlRecetas += `<p><strong>Ingredientes:</strong></p><ul>`;
    for (let j = 0; j < r.ingredientes.length; j++) {
      htmlRecetas += `<li>${ r.ingredientes[j] }</li>`;
    }
    htmlRecetas += `</ul>`;
    htmlRecetas += `<p><strong>Preparación:</strong></p>`;
    htmlRecetas += `<p>${ r.preparacion }</p>`;
    htmlRecetas += `<img src="${ r.img }" alt="${ r.alt }" class="img-receta">`;
    htmlRecetas += `</div>`;
  }

  cont.innerHTML = htmlRecetas;
});
