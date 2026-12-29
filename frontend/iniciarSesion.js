enviar = document.getElementsByClassName("enviar")[0];

enviar.addEventListener("click", () => {
  input1 = document.getElementsByClassName("input1")[0].value;
  input2 = document.getElementsByClassName("input2")[0].value;
  if (input1 != "" && input2 != "") {
    fetch("http://localhost:3000/iniciarsesion", {
      method: "POST",
      credentials: "include",
      body: JSON.stringify({ input1, input2 }),
      headers: { "Content-Type": "application/json" },
    })
      .then((response) => response.json())

      .then((data) => {
        console.log(data);

        if (data.user.rol === "admin") {
          window.location.href = `${window.location.protocol}//${window.location.host}/fichasTecnicas.html`;
        } else {
          window.location.href = `${window.location.protocol}//${window.location.host}/fichasTecnicas.html`;
        }
      });
  }
});
