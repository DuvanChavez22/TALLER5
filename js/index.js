document.addEventListener("DOMContentLoaded", function() {

  const style = document.createElement("style");
  style.textContent = `
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px 20px;
    }

    h1 {
      font-size: 28px;
      color: #333;
      margin-bottom: 10px;
      text-align: center;
    }

    p.subtitulo {
      font-size: 14px;
      color: #777;
      margin-bottom: 40px;
      text-align: center;
    }

    .tarjetas {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .tarjeta {
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      width: 220px;
      padding: 25px 20px;
      text-align: center;
      text-decoration: none;
      color: #333;
      transition: box-shadow 0.2s, transform 0.2s;
    }

    .tarjeta:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      transform: translateY(-4px);
    }

    .tarjeta .icono {
      font-size: 36px;
      margin-bottom: 12px;
    }

    .tarjeta h2 {
      font-size: 16px;
      margin-bottom: 8px;
      color: #222;
    }

    .tarjeta p {
      font-size: 12px;
      color: #888;
    }
  `;
  document.head.appendChild(style);

  const h1 = document.createElement("h1");
  h1.textContent = "Menú Principal";
  document.body.appendChild(h1);

  const subtitulo = document.createElement("p");
  subtitulo.className = "subtitulo";
  subtitulo.textContent = "Selecciona una página para ver su contenido";
  document.body.appendChild(subtitulo);

  const paginas = [
    {
      titulo: "Ejemplo Tablas # 1",
      descripcion: "Horario del Evento (3 Días)",
      icono: "📅",
      enlace: "html/ejercicio1.html"
    },
    {
      titulo: "Ejemplo Tablas # 2",
      descripcion: "Productos y Especificaciones",
      icono: "💻",
      enlace: "html/ejercicio2.html"
    },
    {
      titulo: "Ejemplo Tablas # 3",
      descripcion: "Layout con menú y galería",
      icono: "🖼️",
      enlace: "html/ejercicio3.html"
    }
  ];

  const contenedor = document.createElement("div");
  contenedor.className = "tarjetas";

  paginas.forEach(p => {
    const tarjeta = document.createElement("a");
    tarjeta.href = p.enlace;
    tarjeta.className = "tarjeta";

    const icono = document.createElement("div");
    icono.className = "icono";
    icono.textContent = p.icono;
    tarjeta.appendChild(icono);

    const titulo = document.createElement("h2");
    titulo.textContent = p.titulo;
    tarjeta.appendChild(titulo);

    const desc = document.createElement("p");
    desc.textContent = p.descripcion;
    tarjeta.appendChild(desc);

    contenedor.appendChild(tarjeta);
  });

  document.body.appendChild(contenedor);

});