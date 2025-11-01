//Ejericio 4: Carrito de compras con descuentos 
console.log("Ejericio 4: Carrito de compras con descuentos");

function Carrito(){
    this.productos = [];
    this.total = 0;
    this.agregarProducto = function(nombre, precio){
        this.productos.push({nombre, precio}); 
        this.total += precio;
    };
    this.calcularDescuento = function(){
        if (this.total > 100){
            return this.total -= this.total*0.1;
        }else if ( this.total >= 50 && this.total <= 100){
            return this.total -= this.total*0.05;
        }else{
            return this.total;
        }    
    };

}

const carrito = new Carrito();
carrito.agregarProducto("cargador", 11);
carrito.agregarProducto("celular", 50);
carrito.agregarProducto("camara", 40);
console.log(carrito.calcularDescuento());


