//Ejercicio 2: Lista de compras
console.log("Ejercicio 2: Lista de compras");

function ListaCompras (){
    this.productos = [];
    this.agregar = function(producto){
        this.productos.push(producto)
    };
    this.mostrar = function(){
        for(let i = 0; i < this.productos.length; i++){
            console.log(`${i+1}.${this.productos[i]}`);
        } 
    }   
}

const listado = new ListaCompras();
listado.agregar("Manzana");
listado.agregar("Arroz")
listado.agregar("Aceite");

listado.mostrar()

