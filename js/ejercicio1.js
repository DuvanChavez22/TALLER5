document.addEventListener("DOMContentLoaded", function() {

const h2 = document.createElement("h2");
h2.textContent = "Horario del Evento (3 Dias)";
h2.style.textAlign = "center";
document.body.appendChild(h2);

function crearCelda(tipo, texto, rowspan, colspan) {
  const celda = document.createElement(tipo);
  celda.textContent = texto;
  if (rowspan > 1) celda.setAttribute("rowspan", rowspan);
  if (colspan > 1) celda.setAttribute("colspan", colspan);
  return celda;
}

const table = document.createElement("table");
table.setAttribute("border", "1");
table.setAttribute("cellpadding", "10");
table.setAttribute("cellspacing", "0");
table.setAttribute("width", "100%");

const thead = document.createElement("thead");
const filaEncabezado = document.createElement("tr");

const encabezados = [
  "Día", "8:00 - 9:00", "9:00 - 10:00", "10:00 - 11:00",
  "11:00 - 12:00", "12:00 - 13:00", "13:00 - 14:00", "14:00 - 15:00"
];

encabezados.forEach(texto => {
  filaEncabezado.appendChild(crearCelda("th", texto, 1, 1));
});

thead.appendChild(filaEncabezado);
table.appendChild(thead);

const tbody = document.createElement("tbody");

const lunesF1 = document.createElement("tr");
lunesF1.appendChild(crearCelda("td", "Lunes", 3, 1));
lunesF1.appendChild(crearCelda("td", "Sesión de Apertura", 1, 1));
lunesF1.appendChild(crearCelda("td", "", 1, 1));
lunesF1.appendChild(crearCelda("td", "Descanso", 1, 1));
lunesF1.appendChild(crearCelda("td", "Charla Técnica A", 1, 2));
lunesF1.appendChild(crearCelda("td", "Almuerzo", 2, 1));
lunesF1.appendChild(crearCelda("td", "Taller Práctico", 1, 1));
tbody.appendChild(lunesF1);

const lunesF2 = document.createElement("tr");
lunesF2.appendChild(crearCelda("td", "Panel de Discusión", 1, 1));
lunesF2.appendChild(crearCelda("td", "", 1, 1));
lunesF2.appendChild(crearCelda("td", "Networking", 1, 1));
lunesF2.appendChild(crearCelda("td", "Charla Técnica B", 1, 2));
lunesF2.appendChild(crearCelda("td", "", 1, 1));
tbody.appendChild(lunesF2);

const lunesF3 = document.createElement("tr");
for (let i = 0; i < 7; i++) lunesF3.appendChild(crearCelda("td", "", 1, 1));
tbody.appendChild(lunesF3);

const martesF1 = document.createElement("tr");
martesF1.appendChild(crearCelda("td", "Martes", 3, 1));
martesF1.appendChild(crearCelda("td", "Registro", 1, 1));
martesF1.appendChild(crearCelda("td", "Keynote", 1, 1));
martesF1.appendChild(crearCelda("td", "", 1, 1));
martesF1.appendChild(crearCelda("td", "Descanso", 1, 1));
martesF1.appendChild(crearCelda("td", "Charla Técnica C", 1, 1));
martesF1.appendChild(crearCelda("td", "", 1, 1));
martesF1.appendChild(crearCelda("td", "Mesa Redonda", 1, 1));
tbody.appendChild(martesF1);

const martesF2 = document.createElement("tr");
martesF2.appendChild(crearCelda("td", "Taller Avanzado", 1, 1));
martesF2.appendChild(crearCelda("td", "", 1, 1));
martesF2.appendChild(crearCelda("td", "Networking", 1, 1));
martesF2.appendChild(crearCelda("td", "Charla Técnica D", 1, 2));
martesF2.appendChild(crearCelda("td", "Exhibición", 1, 1));
martesF2.appendChild(crearCelda("td", "", 1, 1));
tbody.appendChild(martesF2);

const martesF3 = document.createElement("tr");
martesF3.appendChild(crearCelda("td", "Charla Técnica E", 1, 1));
for (let i = 0; i < 6; i++) martesF3.appendChild(crearCelda("td", "", 1, 1));
tbody.appendChild(martesF3);

const miercolesF1 = document.createElement("tr");
miercolesF1.appendChild(crearCelda("td", "Miércoles", 3, 1));
miercolesF1.appendChild(crearCelda("td", "Desayuno de Negocios", 3, 1));
miercolesF1.appendChild(crearCelda("td", "", 1, 1));
miercolesF1.appendChild(crearCelda("td", "Descanso", 1, 1));
miercolesF1.appendChild(crearCelda("td", "Charla Técnica F", 1, 2));
miercolesF1.appendChild(crearCelda("td", "Almuerzo", 2, 1));
miercolesF1.appendChild(crearCelda("td", "Conferencia de Cierre", 1, 1));
tbody.appendChild(miercolesF1);

const miercolesF2 = document.createElement("tr");
miercolesF2.appendChild(crearCelda("td", "", 1, 1));
miercolesF2.appendChild(crearCelda("td", "Panel de Discusión", 1, 1));
miercolesF2.appendChild(crearCelda("td", "", 1, 1));
miercolesF2.appendChild(crearCelda("td", "", 1, 1));
miercolesF2.appendChild(crearCelda("td", "Networking", 1, 1));
tbody.appendChild(miercolesF2);

const miercolesF3 = document.createElement("tr");
miercolesF3.appendChild(crearCelda("td", "", 1, 1));
miercolesF3.appendChild(crearCelda("td", "Entrega de Premios", 1, 1));

const tdTallerFinal = document.createElement("td");
const strike = document.createElement("s");
strike.textContent = "Taller Final";
tdTallerFinal.appendChild(strike);
miercolesF3.appendChild(tdTallerFinal);

for (let i = 0; i < 3; i++) miercolesF3.appendChild(crearCelda("td", "", 1, 1));
tbody.appendChild(miercolesF3);

table.appendChild(tbody);
document.body.appendChild(table);
});