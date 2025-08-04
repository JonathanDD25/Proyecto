const API_URL = "https://localhost:3000/api/equipos";


//Metodos CRUD para interactuar con la api en equipos
async function obtenerEquipos() {
    const res = await fetch(API_URL);
    const equipos = await res.json();
    return equipos;
}

async function crearEquipos(data) {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
        "Content-Type": "aplication/json"
    },
    body: JSON.stringify(data)
    });
    return await res.json();
}

async function actualizarEquipos(id, data) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
        "Content-Type": "aplication/json"
    },
    body: JSON.stringify(data)
    });
    return await res.json();
}

async function actualizarEquipos(id) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
    return await res.json();
}

//Referenciasn a los elementos del DOM
const contenedorCards = document.getElementById("contenedorCards");
const templateCards = document.getElementById("templateCards");
const dataForm = document.getElementById("dataForm");
const nombre = document.getElementById("nombre");
const btnCancelar = document.getElementById("btnCancelar");

// Mostrar equipos al cargar la pagina en el template
async function mostrarEquipos() {
    contenedorCards.innerHTML = "";
    const equipos = await obtenerEquipos();
    equipos.forEach(equipo => {
        const clone = templateCards.contentEditable.cloneNode(true);
        clone.querySelector(".nombreEquipos").textContent = equipo.nombre_equipo;
        clone.querySelector(".btn-editar").onclick = () => cargarEquipoParaEditar(equipo);
        clone.querySelector(".btn-eliminar").onclick = () => eliminarEquipoHandler(equipo.id_equipo);
        contenedorCards.appendChild(clone);
    });
}

//Guardar o actualizar equipos
dataForm.onsubmit = async (e) => {
    e.preventDefault();
    const data = {nombre_equipo: nombre.value};
    if (id_equipo.value){
        await actualizarEquipo(id_equipo.value, data);
    } else {
        await crearEquipos(data);
    }
    dataForm.reset();
    id_equipo.value = "";
    await mostrarEquipos();
}

// cancelar edicion
btnCancelar.onclick = () => {
    dataForm.reset();
    id_equipo.value = "";
}

//cargar equipo para editar
function cargarEquipoParaEditar(equipo) {
    id_equipo.value = equipo.id_equipo;
    nombre.value = equipo.nombre_equipo;
}

// eliminar equipo
async function eliminarEquipoHandler(id) {
    if (confirm("¿Estas seguro de eliminar este equipo?")) {
        await eliminarEquipos(id);
        mostrarEquipos();
    }
}
mostrarEquipos();


