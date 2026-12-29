let icono = "";
let texto = "";

fetch("http://localhost:3000/admin", {
  method: "GET",
  credentials: "include",
})
  .then((res) => res.json())
  .then((data) => {
    if (data.rol === "admin") {
      icono = "add";
      texto = "AGREGAR FICHA";
    } else {
      icono = "visibility";
      texto = "VER FICHA";
    }
  });

fetch("http://localhost:3000/camiones", {
  method: "GET",
  credentials: "include",
  headers: { "Content-Type": "application/json" },
})
  .then((response) => response.json())
  .then((data) => {
    const contenedor = document.getElementsByClassName("father")[0];
    data.forEach((camion) => {
      // crear div principal
      const div = document.createElement("div");
      div.className =
        "camiones bg-surface-container-lowest border border-outline-variant p-6 flex justify-between items-center";

      // crear span con el código/patente
      const span = document.createElement("span");
      span.className = "font-body-md text-body-md text-on-surface font-medium";
      span.textContent = camion.nombre;

      // crear link VER
      const link = document.createElement("a");
      link.className =
        "rounded-md cursor-pointer bg-primary-container text-on-primary-container p-2 flex items-center gap-2 hover:bg-opacity-90 transition-all";

      link.dataset.nombre = camion.nombre;

      link.addEventListener("click", (e) => {
        e.preventDefault();
        const valor = link.dataset.nombre;
        window.location.href = `camiones.html?dato=${encodeURIComponent(
          valor
        )}`;
      });

      const icon = document.createElement("span");
      icon.className = "material-symbols-outlined text-sm";
      icon.textContent = `${icono}`;

      const label = document.createElement("span");
      label.className = " font-label-sm text-label-sm font-bold";
      label.textContent = `${texto}`;

      link.appendChild(icon);
      link.appendChild(label);

      // armar estructura
      const textDiv = document.createElement("div");
      textDiv.className = "flex flex-col gap-1";
      textDiv.appendChild(span);

      div.appendChild(textDiv);
      div.appendChild(link);

      contenedor.appendChild(div);

      const buscador = document.getElementById("buscador");
      const items = document.querySelectorAll(".camiones");

      buscador.addEventListener("input", () => {
        const texto = buscador.value.toLowerCase();

        items.forEach((item) => {
          const contenido = item.textContent.toLowerCase();
          if (contenido.includes(texto)) {
            item.style.display = "flex";
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  });
