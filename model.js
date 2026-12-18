
class PersonaModel {

    constructor() {
        this.personas = JSON.parse(
            localStorage.getItem("personas")
        ) || [];
    }

    guardarDatos() {
        localStorage.setItem(
            "personas",
            JSON.stringify(this.personas)
        );
    }

    agregarPersona(persona) {
        this.personas.push(persona);
        this.guardarDatos();
    }

    obtenerPersonas() {
        return this.personas;
    }

    eliminarPersona(index) {
        this.personas.splice(index, 1);
        this.guardarDatos();
    }

}
