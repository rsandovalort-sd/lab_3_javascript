//Ejercicio 1: Libro
console.log("Ejercicio 1: Libro");

function Libro(titulo, autor){
    this.titulo = titulo;
    this.autor = autor;
    this.infoCompleta = function(){
        return titulo + " - " +  autor; 
    };
    this.prestado = false;
    this.prestar = function() { 
        if (!this.prestado) { 
            this.prestado = true; return `"${this.titulo}" ha sido prestado.`; 
        } else { 
            return `Error: "${this.titulo}" ya está prestado.`; } 
    };
};

const libro1 = new Libro("Cien años de soledad", "Gabriel Garcia Marquez");
const libro2 = new Libro("Historia del tiempo", "Steven Hawking");

console.log(libro1.infoCompleta())
console.log(libro1.prestar())
console.log(libro2.prestar())
console.log(libro1.prestar())




