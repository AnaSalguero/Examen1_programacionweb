function cambioOrden() {
  const Orden = document.getElementById("paragraph").style.flexDirection;
  if (Orden === "row") {
    document.getElementById("paragraph").style.flexDirection = "column";
  } else {
    document.getElementById("paragraph").style.flexDirection = "row";
  }
}
function cambioTitulo() {
  let titulo = prompt("Ingrese el Titulo: ");
  if (titulo === "") {
    document.getElementById("Titulo").textContent =
      "HTML & CSS: Curso práctico avanzado";
    alert("Usted no ingreso ningun titulo, se añadio titulo predeterminado");
  } else if (titulo === null) {
    alert("Operación cancelada");
  } else {
    alert("El titulo se cambio a: " + titulo);
    document.getElementById("Titulo").textContent = titulo;
  }
}
function cambioImagen() {
  let img = document.getElementById("img");
  if (img.src.endsWith("/imagenes/Libro1.jpg")) {
    img.src = "/imagenes/Libro2.jpg";
  } else {
    img.src = "/imagenes/Libro1.jpg";
  }
}

function cambioDescripcion() {
  const tituloDescripcion = document.getElementById("tittleDescription");
  const colorActual = window.getComputedStyle(tituloDescripcion).color;
  if (colorActual === "rgb(0, 0, 0)") {
    tituloDescripcion.style.color = "#6225b3ff";
  } else {
    tituloDescripcion.style.color = "black";
  }
  const parrafoDescripcion =
    document.getElementsByClassName("paragraphDescrip");
  for (let i = 0; i < parrafoDescripcion.length; i++) {
    const fontActual = window.getComputedStyle(
      parrafoDescripcion[i]
    ).fontFamily;
    if (fontActual.includes("Times New Roman")) {
      parrafoDescripcion[i].style.fontFamily = "Georgia";
    } else {
      parrafoDescripcion[i].style.fontFamily = "Times New Roman";
    }
  }
}
