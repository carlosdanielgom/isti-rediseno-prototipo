// IS-TI · prototipo: menú móvil, conmutador de idioma, búsqueda en catálogo y cotización con producto.
(function () {
  // Menú móvil
  var boton = document.querySelector(".abrir-menu");
  var menu = document.getElementById("menu");
  if (boton && menu) {
    boton.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", String(abierto));
      boton.textContent = abierto ? "Cerrar" : "Menú";
    });
  }

  // Cerrar el desplegable "Países" al hacer clic fuera o con Escape
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".menu details[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".menu details[open]").forEach(function (d) {
      d.removeAttribute("open");
      d.querySelector("summary").focus();
    });
  });

  // Idioma: en el prototipo solo cambia el estado visual
  document.querySelectorAll(".idioma button").forEach(function (b) {
    b.addEventListener("click", function () {
      b.parentElement.querySelectorAll("button").forEach(function (o) {
        o.setAttribute("aria-pressed", String(o === b));
      });
      document.documentElement.lang = b.dataset.lang;
    });
  });

  // Cotización: ?producto=Acesulfame%20K llega escrito en el formulario
  var params = new URLSearchParams(location.search);
  var producto = params.get("producto");
  var campoProducto = document.getElementById("producto");
  if (producto && campoProducto) {
    campoProducto.value = producto;
    var mensaje = document.getElementById("mensaje");
    if (mensaje && !mensaje.value) {
      mensaje.value = "Quiero cotizar " + producto + ". Cantidad aproximada: ";
    }
  }

  // Envío simulado
  document.querySelectorAll("form.formulario").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var aviso = f.querySelector(".aviso-enviado");
      if (aviso) {
        aviso.classList.add("visible");
        aviso.focus();
      }
    });
  });

  // Búsqueda en el catálogo
  var buscador = document.getElementById("buscar");
  if (buscador) {
    var filas = document.querySelectorAll(".productos li");
    var vacio = document.querySelector(".sin-resultados");
    var normalizar = function (t) {
      return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    };
    buscador.addEventListener("input", function () {
      var q = normalizar(buscador.value.trim());
      var visibles = 0;
      filas.forEach(function (li) {
        var ok = !q || normalizar(li.textContent).indexOf(q) !== -1;
        li.hidden = !ok;
        if (ok) visibles++;
      });
      if (vacio) vacio.classList.toggle("visible", visibles === 0);
    });
  }
})();

// Si el logo remoto no carga (p. ej. en una vista previa sin red), se muestra el nombre en texto.
document.querySelectorAll(".logo img").forEach(function (img) {
  var cambiar = function () {
    var t = document.createElement("span");
    t.className = "logo-texto";
    t.textContent = "IS-TI";
    img.replaceWith(t);
  };
  if (img.complete && img.naturalWidth === 0) cambiar();
  else img.addEventListener("error", cambiar);
});
