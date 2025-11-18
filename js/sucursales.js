
const sucursales = [
  {
    nombre: "Sucursal Mario Bravo",
    direccion: "Mario Bravo 1050, C1175 ABT, Cdad. Autónoma de Buenos Aires",
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.3495158856343!2d-58.42282998476961!3d-34.59937076488008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca88a0893bbd%3A0x4c1637c52a7d258f!2sMario%20Bravo%201050%2C%20C1175ABT%20CABA!5e0!3m2!1ses-419!2sar!4v1717874100000!5m2!1ses-419!2sar"
  },
  {
    nombre: "Sucursal Jean Jaurès",
    direccion: "Jean Jaurès 932, C1215 ACR, Cdad. Autónoma de Buenos Aires",
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.574137839781!2d-58.419461684769774!3d-34.597620764831534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca91e9e985ff%3A0x637b1f8b9fcf2217!2sJean%20Jaur%C3%A8s%20932%2C%20C1215ACR%20CABA!5e0!3m2!1ses-419!2sar!4v1717874120000!5m2!1ses-419!2sar"
  },
  {
    nombre: "Sucursal José A. Cabrera",
    direccion: "José A. Cabrera 3641, C1186AAQ, Cdad. Autónoma de Buenos Aires",
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.458244586098!2d-58.41855828477042!3d-34.59172656468373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca84d37f4f81%3A0xe89f7d7aa1bd33c3!2sJos%C3%A9%20A.%20Cabrera%203641%2C%20C1186AAQ%20CABA!5e0!3m2!1ses-419!2sar!4v1717874140000!5m2!1ses-419!2sar"
  }
];


const container = document.getElementById('sucursales-container');

for (let i = 0; i < sucursales.length; i++) {
  const suc = sucursales[i];
  const html = `
    <article class="sucursal">
      <h3>${suc.nombre}</h3>
      <iframe src="${suc.mapa}" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
      <p>${suc.direccion}</p>
    </article>
  `;
  container.innerHTML += html;
}
