//Ejercicio 3: Reproductor de música
console.log("Ejercicio 3: Reproductor de música")

function Reproductor(){
    this.estado = "reproduciendo";
    this.play = function(){
        if (this.estado === "pausado" || this.estado === "detenido"){
            this.estado = "pausar";
            return "Reproduciendo musica";
        }else{
            return "Ya se está reproduciendo música";
        }
    };
    this.pausar = function(){
        if (this.estado === "reproduciendo"){
            this.estado = "pausado";
            return "Música pausada";
        }else{
            return "No hay música reproduciéndose";
        }
    };
    this.detener = function(){
        if (this.estado === "reproduciendo" || this.estado === "pausado" ){
            this.estado = "detenido";
            return "Música detenida";
        }
    }     
}

const cancion = new Reproductor();

console.log(cancion.detener());




