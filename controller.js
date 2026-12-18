
class PersonaController {

    constructor(model, view) {

        this.model = model;
        this.view = view;

        this.formulario = document.getElementById("formRegistro");

        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            this.registrar();
        });

        this.view.lista.addEventListener("click", (e) => {

            if (e.target.classList.contains("eliminar")) {

                const index = Number(e.target.dataset.index);

                this.model.eliminarPersona(index);
                this.view.mostrarPersonas(
                    this.model.obtenerPersonas()
                );

            }

        });

    }

    registrar() {

        const persona = {
            nombre: document.getElementById("nombre").value.trim(),
            ciudad: document.getElementById("ciudad").value.trim(),
            telefono: document.getElementById("telefono").value.trim(),
            sexo: document.getElementById("sexo").value,
            email: document.getElementById("email").value.trim(),
            fechaNacimiento: document.getElementById("fechaNacimiento").value,
            salario: document.getElementById("salario").value,
            profesion: document.getElementById("profesion").value.trim()
        };

        if (persona.salario < 0 || persona.salario === "") {
            alert("Ingrese un salario válido.");
            return;
        }

        if (new Date(persona.fechaNacimiento) > new Date()) {
            alert("La fecha de nacimiento no puede ser futura.");
            return;
        }

        this.model.agregarPersona(persona);

        this.view.mostrarPersonas(
            this.model.obtenerPersonas()
        );

        this.formulario.reset();

        alert("Persona registrada correctamente.");

    }

}

// Inicializar aplicación
const modelo = new PersonaModel();
const vista = new PersonaView();
const controlador = new PersonaController(modelo, vista);

// Mostrar registros guardados
vista.mostrarPersonas(modelo.obtenerPersonas());
