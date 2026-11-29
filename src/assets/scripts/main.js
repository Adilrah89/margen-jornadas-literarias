import Collapse from "bootstrap/js/dist/collapse";
import debounce from "lodash.debounce";

// Bootstrap enlaza los controles del acordeón al importar Collapse.
document.querySelectorAll(".accordion-collapse").forEach((panel) => {
  Collapse.getOrCreateInstance(panel, { toggle: false });
});

const taller = document.querySelector("#taller");
if (taller) {
  const titulo = taller.querySelector("#titulo-relato");
  const relato = taller.querySelector("#relato");
  const recuento = taller.querySelector("#recuento");
  const aviso = taller.querySelector("#aviso");

  function contar() {
    const palabras = relato.value.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || [];
    const total = palabras.length;
    const exceso = Math.max(0, total - 100);
    recuento.dataset.exceso = String(exceso > 0);
    recuento.textContent = total + " de 100 palabras" + (exceso ? " · Sobran " + exceso : "");
    return total;
  }

  relato.addEventListener("input", debounce(contar, 160));
  taller.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!contar()) {
      aviso.textContent = "Escribe al menos una palabra para descargar el borrador.";
      relato.focus();
      return;
    }
    const texto = (titulo.value.trim() || "Sin título") + "\n\n" + relato.value.trim() + "\n";
    const url = URL.createObjectURL(new Blob([texto], { type: "text/plain;charset=utf-8" }));
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "microrrelato-margen.txt";
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    aviso.textContent = "Descarga preparada. Conserva el archivo para seguir editando tu relato.";
  });
}
