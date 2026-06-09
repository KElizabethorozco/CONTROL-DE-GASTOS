let productos =
JSON.parse(localStorage.getItem("gastos")) || [];

let saldoInicial =
parseFloat(localStorage.getItem("saldoInicial")) || 0;

document.getElementById("mostrarSaldo").textContent =
saldoInicial.toFixed(2);

mostrarProductos();

function guardarSaldo(){

    saldoInicial =
    parseFloat(document.getElementById("saldoInicial").value);

    if(isNaN(saldoInicial)){
        alert("Ingrese un saldo válido");
        return;
    }

    localStorage.setItem(
        "saldoInicial",
        saldoInicial
    );

    actualizarResumen();
}

function agregarProducto(){

    let producto =
    document.getElementById("producto").value;

    let cantidad =
    parseFloat(document.getElementById("cantidad").value);

    let precio =
    parseFloat(document.getElementById("precio").value);

    if(
        producto === "" ||
        isNaN(cantidad) ||
        isNaN(precio)
    ){
        alert("Complete todos los campos");
        return;
    }

    productos.push({
        producto,
        cantidad,
        precio
    });

    guardarDatos();

    document.getElementById("producto").value="";
    document.getElementById("cantidad").value="";
    document.getElementById("precio").value="";

    mostrarProductos();
}

function mostrarProductos(){

    let tabla =
    document.getElementById("tablaProductos");

    tabla.innerHTML="";

    productos.forEach((item,index)=>{

        let subtotal =
        item.cantidad * item.precio;

        tabla.innerHTML += `
        <tr>
            <td>${item.producto}</td>
            <td>${item.cantidad}</td>
            <td>$${item.precio.toFixed(2)}</td>
            <td>$${subtotal.toFixed(2)}</td>
            <td>
                <button
                class="eliminar"
                onclick="eliminarProducto(${index})">
                ❌
                </button>
            </td>
        </tr>
        `;
    });

    actualizarResumen();
}

function actualizarResumen(){

    let totalGastado = 0;

    productos.forEach(item => {

        totalGastado +=
        item.cantidad * item.precio;

    });

    let restante =
    saldoInicial - totalGastado;

    document.getElementById("mostrarSaldo").textContent =
    saldoInicial.toFixed(2);

    document.getElementById("gastado").textContent =
    totalGastado.toFixed(2);

    document.getElementById("restante").textContent =
    restante.toFixed(2);
}

function eliminarProducto(index){

    productos.splice(index,1);

    guardarDatos();

    mostrarProductos();
}

function borrarTodo(){

    if(confirm("¿Desea eliminar todos los registros?")){

        productos=[];

        guardarDatos();

        mostrarProductos();
    }
}

function guardarDatos(){

    localStorage.setItem(
        "gastos",
        JSON.stringify(productos)
    );
}