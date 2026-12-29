const params = new URLSearchParams(window.location.search);
const modelo = params.get("dato");

fetch("http://localhost:3000/admin", {
  method: "GET",
  credentials: "include",
})
  .then((res) => res.json())
  .then((data) => {
    if (data.rol === "admin" || data.rol === "user") {
      const estado = data.rol === "user";
      document
        .querySelectorAll(
          ".dato1, .dato2, .dato3, .dato4, .dato5, .dato6, .dato7, .dato8, .dato9, .dato10, .dato11, .dato12, .dato13, .dato14, .dato15, .dato16, .enviar"
        )
        .forEach((el) => {
          el.disabled = estado;
          if (!estado) {
            el.classList.remove("hidden");
            carrusel = document.getElementsByClassName("carrusel")[0];
            carrusel.classList.add("hidden");
          }
        });
      if (estado) {
        fetch(`http://localhost:3000/recibirdatos/${modelo}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.ok) {
              const carrusel = document.querySelector(".carrusel .flex");
              carrusel.innerHTML = ""; // limpiar antes de renderizar

              data.data.forEach((ficha, index) => {
                const item = document.createElement("div");
                item.className =
                  "elementocarrusel cursor-pointer flex-shrink-0 w-12 h-12 flex items-center justify-center rounded border-2 border-yellow-400 text-yellow-700 bg-white hover:border-yellow-500 hover:bg-yellow-50 transition";

                // contenido: número o patente
                const fechaObj = new Date(ficha.fecha);
                item.textContent = fechaObj.toLocaleDateString("es-AR", {
                  day: "2-digit",
                  month: "2-digit",
                });
                item.addEventListener("click", () => {
                  const inputFecha =
                    document.getElementsByClassName("fecha")[0];
                  const fechaObj = new Date(ficha.fecha);
                  inputFecha.value = fechaObj.toISOString().split("T")[0];
                  document.getElementsByClassName("dato1")[0].textContent =
                    ficha.modelo;
                  document.getElementsByClassName("dato2")[0].textContent =
                    ficha.patente;
                  document.getElementsByClassName("dato3")[0].textContent =
                    ficha.año;
                  document.getElementsByClassName("dato4")[0].textContent =
                    ficha.numerodechasis;
                  document.getElementsByClassName("dato5")[0].textContent =
                    ficha.marca;
                  document.getElementsByClassName("dato6")[0].textContent =
                    ficha.modelodecamion;
                  document.getElementsByClassName("dato7")[0].textContent =
                    ficha.numerodemotor;
                  document.getElementsByClassName("dato8")[0].textContent =
                    ficha.frenos;
                  document.getElementsByClassName("dato9")[0].textContent =
                    ficha.embrague;
                  document.getElementsByClassName("dato10")[0].textContent =
                    ficha.trendelantero;
                  document.getElementsByClassName("dato11")[0].textContent =
                    ficha.servicio;
                  document.getElementsByClassName("dato12")[0].textContent =
                    ficha.inyeccion;
                  document.getElementsByClassName("dato13")[0].textContent =
                    ficha.chapaypintura;
                  document.getElementsByClassName("dato14")[0].textContent =
                    ficha.aireacondicionado;
                  document.getElementsByClassName("dato15")[0].textContent =
                    ficha.gomeria;
                  document.getElementsByClassName("dato16")[0].textContent =
                    ficha.extra;
                });

                carrusel.appendChild(item);
              });
            }
          })
          .catch((err) => console.error("Error en fetch:", err));
      }
    } else {
      window.location.href = "/iniciarsesion.html";
    }
  });

const enviar = document.getElementsByClassName("enviar")[0];

numerodeub = document.getElementsByClassName("dato1")[0];
numerodeub.value = modelo;
numerodeub.readOnly = true;

enviar.addEventListener("click", () => {
  const input0 = document.getElementsByClassName("fecha")[0]; // fecha
  const campos = document.querySelectorAll(
    ".dato2, .dato3, .dato4, .dato5, .dato6, .dato7, .dato8, .dato9, .dato10, .dato11, .dato12, .dato13, .dato14, .dato15, .dato16"
  );

  const dataCampos = Array.from(campos).map((el) => el.value.trim());

  const todosVacios = dataCampos.every((val) => val === "");
  const algunoNoVacio = dataCampos.some((val) => val !== "");

  const obligatorios = dataCampos.slice(0, 6);
  const obligatoriosCompletos = obligatorios.every((val) => val !== "");

  if (todosVacios || !input0.value) {
    Swal.fire({
      icon: "error",
      title: "Faltar rellenar campos",
      text: "Verifica la fecha y los campos obligatorios (Seccion datos del camion)",
    });
  } else if (!obligatoriosCompletos) {
    Swal.fire({
      icon: "error",
      title: "Faltar rellenar campos",
      text: "Los campos de *Datos del camion* son obligatorios, completalos",
    });
  } else if (algunoNoVacio && input0.value !== "") {
    const payload = {
      fecha: input0.value,
      modelo: modelo,
      campos: dataCampos,
    };

    fetch("http://localhost:3000/crearfichas", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          Swal.fire({
            icon: "success",
            title: "Ficha creada",
            text: "La ficha se guardó correctamente",
            timer: 3000,
            showConfirmButton: true,
          });

          const vaciar = document.querySelectorAll(
            ".dato1, .dato2, .dato3, .dato4, .dato5, .dato6, .dato7, .dato8, .dato9, .dato10, .dato11, .dato12, .dato13, .dato14, .dato15, .dato16"
          );
          vaciar.forEach((element) => {
            element.value = "";
          });
        } else {
          alert("Error al crear ficha");
        }
      })
      .catch((err) => console.error("Error en fetch:", err));
  }
});
