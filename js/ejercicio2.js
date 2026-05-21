document.addEventListener("DOMContentLoaded", function() {

const titulo = document.createElement("h2");
titulo.textContent = "Productos y Especificaciones";
titulo.style.textAlign = "center";
document.body.appendChild(titulo);

const productos = [
  {
    nombre: "Smartphone X",
    imagen: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&h=100&fit=crop",
    descripcion: "El Smartphone X es un dispositivo de alta gama que ofrece lo último en tecnología móvil.",
    detalles: ["Procesador de última generación", "Pantalla OLED de 6.5 pulgadas", "Batería de larga duración"],
    caracteristicas: ["1. Cámara de 108 MP", "2. Reconocimiento facial", "3. Resistencia al agua y al polvo"],
    especificaciones: ["RAM: 8 GB", "Almacenamiento: 256 GB", "SO: Android 11"]
  },
  {
    nombre: "Laptop Pro",
    imagen: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop",
    descripcion: "La Laptop Pro es perfecta para profesionales que necesitan un equipo potente y portátil.",
    detalles: ["Procesador Intel Core i7", "16 GB de RAM", "SSD de 512 GB"],
    caracteristicas: ["1. Pantalla 4K UHD", "2. Teclado retroiluminado", "3. Batería de 10 horas"],
    especificaciones: ["SSD: 512 GB", "Peso: 1.5 kg", "Duración de la batería: 10 horas"]
  },
  {
    nombre: "Tablet Z",
    imagen: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=100&h=100&fit=crop",
    descripcion: "La Tablet Z es ideal para entretenimiento y productividad en movimiento.",
    detalles: ["Pantalla de 10 pulgadas", "4 GB de RAM", "Almacenamiento de 64 GB"],
    caracteristicas: ["1. Compatible con stylus", "2. Batería de 12 horas", "3. Conectividad LTE"],
    especificaciones: ["RAM: 4 GB", "Peso: 500 g", "Conectividad: LTE, Wi-Fi"]
  }
];

function crearCelda(tipo, contenido) {
  const celda = document.createElement(tipo);
  if (typeof contenido === "string") {
    celda.textContent = contenido;
  } else {
    celda.appendChild(contenido);
  }
  return celda;
}

const table = document.createElement("table");
table.setAttribute("border", "1");
table.setAttribute("cellpadding", "10");
table.setAttribute("cellspacing", "0");
table.setAttribute("width", "100%");

const thead = document.createElement("thead");
const filaEncabezado = document.createElement("tr");

const encabezados = ["Producto", "Imagen", "Descripción", "Características", "Especificaciones"];
encabezados.forEach(texto => {
  const th = document.createElement("th");
  th.textContent = texto;
  filaEncabezado.appendChild(th);
});

thead.appendChild(filaEncabezado);
table.appendChild(thead);

const tbody = document.createElement("tbody");

productos.forEach(p => {
  const fila = document.createElement("tr");

  const tdNombre = document.createElement("td");
  const strong = document.createElement("strong");
  strong.textContent = p.nombre;
  tdNombre.appendChild(strong);
  tdNombre.style.verticalAlign = "middle";
  tdNombre.style.textAlign = "center";
  fila.appendChild(tdNombre);

  const tdImagen = document.createElement("td");
  tdImagen.style.textAlign = "center";
  tdImagen.style.verticalAlign = "middle";
  const img = document.createElement("img");
  img.src = p.imagen;
  img.alt = p.nombre;
  img.setAttribute("width", "100");
  img.setAttribute("height", "100");
  tdImagen.appendChild(img);
  fila.appendChild(tdImagen);

  const tdDesc = document.createElement("td");
  tdDesc.style.verticalAlign = "top";
  const parrafo = document.createElement("p");
  parrafo.textContent = p.descripcion;
  tdDesc.appendChild(parrafo);
  const ul = document.createElement("ul");
  p.detalles.forEach(d => {
    const li = document.createElement("li");
    li.textContent = d;
    ul.appendChild(li);
  });
  tdDesc.appendChild(ul);
  fila.appendChild(tdDesc);

  const tdCaract = document.createElement("td");
  tdCaract.style.verticalAlign = "top";
  p.caracteristicas.forEach(c => {
    const linea = document.createElement("p");
    linea.textContent = c;
    linea.style.margin = "2px 0";
    tdCaract.appendChild(linea);
  });
  fila.appendChild(tdCaract);

  const tdEspec = document.createElement("td");
  tdEspec.style.verticalAlign = "top";
  p.especificaciones.forEach(e => {
    const linea = document.createElement("p");
    linea.textContent = e;
    linea.style.margin = "2px 0";
    tdEspec.appendChild(linea);
  });
  fila.appendChild(tdEspec);

  tbody.appendChild(fila);
});

table.appendChild(tbody);
document.body.appendChild(table);

const enlace = document.createElement("a");
enlace.href = "../index.html";
enlace.textContent = "← Volver al Menú Principal";
enlace.style.display = "block";
enlace.style.marginTop = "20px";
document.body.appendChild(enlace);
});