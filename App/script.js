let usuarios=[], productos=[], total=0, chart;

// USUARIOS
function agregarUsuario(){
usuarios.push({nombre:u_nombre.value,edad:u_edad.value,email:u_email.value});
renderUsuarios();
u_nombre.value=u_edad.value=u_email.value="";
}

function renderUsuarios(){
tablaUsuarios.innerHTML="";
usuarios.forEach((u,i)=>{
tablaUsuarios.innerHTML+=`
<tr>
<td>${u.nombre}</td>
<td>${u.edad}</td>
<td>${u.email}</td>
<td><button class="danger" onclick="usuarios.splice(${i},1);renderUsuarios()">X</button></td>
</tr>`;
});
}

// PRODUCTOS
function agregarProducto(){
productos.push({qr:p_qr.value,nombre:p_nombre.value,precio:parseFloat(p_precio.value)});
renderProductos();
p_qr.value=p_nombre.value=p_precio.value="";
}

function renderProductos(){
tablaProductos.innerHTML="";
productos.forEach((p,i)=>{
tablaProductos.innerHTML+=`
<tr>
<td>${p.qr}</td>
<td>${p.nombre}</td>
<td>${p.precio}</td>
<td><button class="danger" onclick="productos.splice(${i},1);renderProductos()">X</button></td>
</tr>`;
});
actualizarGrafica();
}

// FACTURA
function agregarFactura(p){
facturaBody.innerHTML+=`<tr><td>${p.nombre}</td><td>${p.precio}</td></tr>`;
total+=p.precio;
document.getElementById("total").innerText=total;
}

// PDF
function descargarPDF(){
html2pdf().from(document.getElementById("factura")).save("Factura_GYM_NEXUM.pdf");
}

// BACKEND
async function cargarUsuarios(){
const r=await fetch('/api/usuarios/list');
usuarios=await r.json();
renderUsuarios();
}

async function cargarProductos(){
const r=await fetch('/api/productos/list');
productos=await r.json();
renderProductos();
}

async function actualizarGrafica(){
const r=await fetch('/api/grafica');
const d=await r.json();
if(chart) chart.destroy();
chart=new Chart(grafica,{type:"bar",data:{labels:d.labels,datasets:[{data:d.valores}]}});
}

// QR
function iniciarQR(){
new Html5QrcodeScanner("readerAsistencia",{fps:10,qrbox:180})
.render(t=>qr_asistencia.value=t);

new Html5QrcodeScanner("readerProducto",{fps:10,qrbox:180})
.render(t=>{
const p=productos.find(x=>x.qr===t);
if(p) agregarFactura(p);
});
}

window.addEventListener("load",()=>{
setTimeout(()=>{
cargarUsuarios();
cargarProductos();
actualizarGrafica();
iniciarQR();
},500);
});
