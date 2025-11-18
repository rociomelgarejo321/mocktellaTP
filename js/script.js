document.addEventListener('DOMContentLoaded', () => {

  
  const faqsData = [
    { q: '¿Qué es Mocktella?', a: 'Mocktella es una proteína en polvo pensada para quienes buscan una forma refrescante, tropical y diferente de complementar su alimentación. Nació de la pasión por el diseño, la salud y un estilo de vida equilibrado.' },
    { q: '¿Qué hace única a Mocktella?', a: 'Creemos que una buena alimentación también puede ser divertida, rica y accesible. Mocktella fusiona nutrición, frescura y sabor, en una propuesta inclusiva y alineada con diferentes estilos de vida.' },
    { q: '¿Para quién está pensada Mocktella?', a: 'Para todos. Mocktella es apta para personas que siguen dietas específicas y para quienes simplemente buscan incorporar hábitos saludables de manera simple y rica.' },
    { q: '¿Mocktella es apta para veganos?', a: 'Sí. Mocktella fue diseñada para adaptarse a distintos tipos de alimentación, incluyendo opciones veganas.' },
    { q: '¿Qué sabores ofrece Mocktella?', a: 'Inspirados en lo tropical y refrescante, los sabores de Mocktella buscan romper con lo tradicional y ofrecer una experiencia sensorial diferente. (Próximamente vas a poder conocerlos todos).' },
    { q: '¿Cómo se prepara Mocktella?', a: 'Es muy simple: solo necesitás agua, leche o tu bebida vegetal favorita. Mezclá bien... ¡y listo!' },
    { q: '¿Qué beneficios aporta Mocktella?', a: 'Además de aportar proteína de calidad, Mocktella promueve un estilo de vida saludable, fomenta la educación alimentaria y apuesta por democratizar el acceso a la nutrición.' },
    { q: '¿Dónde puedo conseguir Mocktella?', a: 'Muy pronto vas a poder encontrar Mocktella en nuestra tienda online y en puntos seleccionados. ¡Seguinos en redes para enterarte primero!' },
    { q: '¿Mocktella fomenta algún tipo de impacto social?', a: 'Sí. Desde sus inicios, Mocktella busca generar un impacto nacional positivo: promoviendo la inclusión económica, el acceso a la alimentación saludable y la educación a través de nuestras redes.' },
    { q: '¿Cómo puedo contactar al equipo de Mocktella?', a: 'Podés escribirnos directamente a través de nuestras redes sociales o enviarnos un mensaje desde nuestra web. ¡Nos encanta recibir sus consultas y sugerencias!' }
  ];

  const faqContainer = document.querySelector('.faqs-container');
  
  for (let i = 0; i < faqsData.length; i++) {
    const div = document.createElement('div');
    div.className = 'faq-item';
    div.innerHTML = `
      <button class="faq-question">${faqsData[i].q}</button>
      <div class="faq-answer">${faqsData[i].a}</div>
    `;
    faqContainer.appendChild(div);
  }

  faqContainer.addEventListener('click', function(e) {
    if (e.target.classList.contains('faq-question')) {
      const item = e.target.parentElement;
      const allItems = faqContainer.querySelectorAll('.faq-item');
      allItems.forEach(function(o) {
        if (o !== item) o.classList.remove('active');
      });
      item.classList.toggle('active');
    }
  });


  const testimonios = [
    { nombre: 'Lucía Fernandez', imagen: './images/testimonio1.png', comentario: 'Mocktella cambió mi forma de ver la nutrición. Refrescante, fácil de preparar y deliciosa.', estrellas: 5 },
    { nombre: 'Irene Lavena',    imagen: './images/testimonio3.png', comentario: 'Ideal para mis días activos. Ligera, sabrosa y encima apta para veganos.', estrellas: 5 },
    { nombre: 'Valentina Falcon',imagen: './images/testimonio5.png', comentario: 'Desde que descubrí Mocktella, mis desayunos son mucho más ricos y saludables.', estrellas: 5 },
    { nombre: 'Emilio Ravenna',  imagen: './images/testimonio6.png', comentario: 'Un producto diferente, fresco y natural. Lo recomiendo totalmente.', estrellas: 5 }
  ];

  const testimoniosContainer = document.querySelector('.testimonios-container');
  
  for (let i = 0; i < testimonios.length; i++) {
    const article = document.createElement('article');
    article.className = 'testimonio';
    article.innerHTML = `
      <img src="${testimonios[i].imagen}" alt="${testimonios[i].nombre}" class="testimonio-img">
      <p class="testimonio-comentario">"${testimonios[i].comentario}"</p>
      <div class="testimonio-nombre">${testimonios[i].nombre}</div>
      <div class="testimonio-estrellas">
        ${'★'.repeat(testimonios[i].estrellas)}${'☆'.repeat(5 - testimonios[i].estrellas)}
      </div>
    `;
    testimoniosContainer.appendChild(article);
  }
 
  const abrir = document.getElementById('abrirModal');
  const cerrar = document.getElementById('cerrarModal');
  const modal = document.getElementById('modal');
  const form = document.getElementById('formModal');

  abrir.addEventListener('click', () => {
    modal.classList.add('mostrar');      
    modal.style.display = 'flex';
  });

  cerrar.addEventListener('click', () => {
    modal.classList.remove('mostrar');    
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);  
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    modal.classList.remove('mostrar');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);
    form.reset();
  });

});


document.querySelector(".boton-adquirir").addEventListener("click", e => {
  e.preventDefault(); 
  alert("¡Producto adquirido!");
});



const btnTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    btnTop.classList.add('mostrar');
  } else {
    btnTop.classList.remove('mostrar');
  }
});

btnTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' }); 
});
