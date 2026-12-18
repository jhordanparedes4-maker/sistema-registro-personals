
class PersonaModel {

    constructor() {
        this.personas = [];
    }

    agregarPersona(persona) {
        this.personas.push(persona);
    }

    obtenerPersonas() {
        return this.personas;
    }

    eliminarPersona(index) {
        this.personas.splice(index, 1);
    }

}
