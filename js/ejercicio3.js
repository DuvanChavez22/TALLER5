document.addEventListener("DOMContentLoaded", function() {

const style = document.createElement("style");
style.textContent = `
  body { font-family: Arial, sans-serif; margin: 0; padding: 0; }

  /* MENÚ HORIZONTAL */
  #menu { background-color: #f0f0f0; padding: 8px; border-bottom: 1px solid #ccc; }
  #menu a { color: blue; text-decoration: none; margin-right: 20px; font-size: 14px; }
  #menu a:hover { text-decoration: underline; }

  /* CONTENEDOR PRINCIPAL */
  #contenido { display: table; width: 100%; border-collapse: collapse; }

  /* COLUMNA IZQUIERDA */
  #columna-izquierda { display: table-cell; width: 60%; padding: 15px; vertical-align: top; border: 1px solid #ccc; }

  /* COLUMNA DERECHA */
  #columna-derecha { display: table-cell; width: 40%; padding: 10px; vertical-align: top; border: 1px solid #ccc; }

  /* IMÁGENES */
  .img-principal { width: 100%; height: 200px; object-fit: cover; border: 1px solid #ccc; }
  .img-secundaria { width: 100%; height: 120px; object-fit: cover; border: 1px solid #ccc; margin-bottom: 8px; }

  /* GRUPO */
  #grupo { border: 1px solid #ccc; padding: 5px; margin-bottom: 10px; }
  #grupo span { font-size: 12px; color: #555; }

  p { font-size: 13px; line-height: 1.5; }
`;
document.head.appendChild(style);

const menu = document.createElement("nav");
menu.id = "menu";

const opciones = ["Opción 1", "Opción 2", "Opción 3", "Opción 4", "Opción 5"];
opciones.forEach(opcion => {
  const enlace = document.createElement("a");
  enlace.href = "#";
  enlace.textContent = opcion;
  menu.appendChild(enlace);
});

document.body.appendChild(menu);

const contenido = document.createElement("div");
contenido.id = "contenido";

const colIzquierda = document.createElement("div");
colIzquierda.id = "columna-izquierda";

const grupoDiv = document.createElement("div");
grupoDiv.id = "grupo";
const grupoSpan = document.createElement("span");
grupoSpan.textContent = "Group Name";
grupoDiv.appendChild(grupoSpan);
colIzquierda.appendChild(grupoDiv);

const imgPrincipal = document.createElement("img");
imgPrincipal.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop";
imgPrincipal.alt = "Imagen principal";
imgPrincipal.className = "img-principal";
colIzquierda.appendChild(imgPrincipal);

const lorem1 = document.createElement("p");
lorem1.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
colIzquierda.appendChild(lorem1);

const lorem2 = document.createElement("p");
lorem2.textContent = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
colIzquierda.appendChild(lorem2);

const lorem3 = document.createElement("p");
lorem3.textContent = "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.";
colIzquierda.appendChild(lorem3);

contenido.appendChild(colIzquierda);

const colDerecha = document.createElement("div");
colDerecha.id = "columna-derecha";

const imgDerecha = document.createElement("img");
imgDerecha.src = "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=200&fit=crop";
imgDerecha.alt = "Imagen derecha";
imgDerecha.className = "img-principal";
colDerecha.appendChild(imgDerecha);

const loremDerecho = document.createElement("p");
loremDerecho.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula, nisi vel tincidunt fermentum, felis nunc vehicula nisi.";
colDerecha.appendChild(loremDerecho);

const imagenesSmall = [
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=300&h=120&fit=crop",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=120&fit=crop",
  "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=300&h=120&fit=crop"
];

imagenesSmall.forEach((src, index) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "Imagen secundaria " + (index + 1);
  img.className = "img-secundaria";
  colDerecha.appendChild(img);
});

contenido.appendChild(colDerecha);
document.body.appendChild(contenido);

const enlace = document.createElement("a");
enlace.href = "../index.html";
enlace.textContent = "← Volver al Menú Principal";
enlace.style.display = "block";
enlace.style.margin = "20px";
document.body.appendChild(enlace);
});