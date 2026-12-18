
class PersonaView {

    constructor() {
        this.lista = document.getElementById("listaPersonas");
        this.mensaje = document.getElementById("mensajeVacio");
    }

    mostrarPersonas(personas) {

        this.lista.innerHTML = "";

        this.mensaje.style.display =
            personas.length === 0 ? "block" : "none";

        personas.forEach((persona, index) => {

            const fila = document.createElement("tr");

            const valores = [
                persona.nombre,
                persona.ciudad,
                persona.telefono,
                persona.sexo,
                persona.email,
                persona.fechaNacimiento,
                "$" + Number(persona.salario).toFixed(2),
                persona.profesion
            ];

            valores.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const celdaAccion = document.createElement("td");
            const boton = document.createElement("button");

            boton.textContent = "Eliminar";
            boton.className = "eliminar";
            boton.dataset.index = index;

            celdaAccion.appendChild(boton);
            fila.appendChild(celdaAccion);

            this.lista.appendChild(fila);

        });
    }

}
