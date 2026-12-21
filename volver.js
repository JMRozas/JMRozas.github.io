/* Botón "volver al índice" común a todas las webs de CiencIA con IA.
   Se incluye en cada página con:
   <script src="/volver.js" defer></script>
   Para cambiar el aspecto o la posición del botón, edita solo este archivo
   en el repo JMRozas.github.io. */
(function () {
  if (location.pathname === "/" || location.pathname === "/index.html") return;
  if (document.getElementById("cia-volver")) return;

  var estilo = document.createElement("style");
  estilo.textContent =
    "#cia-volver{position:fixed;left:14px;bottom:14px;z-index:2147483000;" +
    "display:inline-flex;align-items:center;gap:.4em;padding:.45em .9em;" +
    "font:600 14px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
    "color:#e6e9f0;background:rgba(13,19,33,.85);border:1px solid #26324f;" +
    "border-radius:999px;text-decoration:none;backdrop-filter:blur(4px);" +
    "box-shadow:0 2px 10px rgba(0,0,0,.35);transition:border-color .15s,background .15s}" +
    "#cia-volver:hover,#cia-volver:focus-visible{border-color:#6fb3ff;background:rgba(21,29,48,.95)}" +
    "#cia-volver .cia-ia{color:#ff4d4d}" +
    "@media print{#cia-volver{display:none}}";
  document.head.appendChild(estilo);

  var a = document.createElement("a");
  a.id = "cia-volver";
  a.href = "/";
  a.title = "Volver al índice de CiencIA con IA";
  a.innerHTML = '<span aria-hidden="true">←</span><span>Cienc<span class="cia-ia">IA</span> con <span class="cia-ia">IA</span></span>';
  document.body.appendChild(a);
})();
