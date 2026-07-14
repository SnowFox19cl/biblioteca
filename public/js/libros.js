const inputNombre = document.getElementById('inputLibro');
const inputId = document.getElementById('idLibro');
const textoControl = document.getElementById('texto-control');
const inputAutor = document.getElementById('inputAutor');
const inputAnioP = document.getElementById('inputAnioP');
const tablaLibro = document.getElementById('tabla-libro');
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const plantilla = document.getElementById('plantilla-fila')
const btnGuardar = document.getElementById('btnGuardar');
const btnEditar = document.getElementById('btnEditar');
const btnBorrar= document.getElementById('btnborrar');

const cargar = async()=>{
    if(!tablaLibro)return
    try{
    tablaLibro.innerHTML =`<tr><td>cargando...</td></tr>`;
    const respuesta = await fetch('/api/libros');
    const libros = await respuesta.json();

    tablaLibro.innerHTML = '';

    if (libros.length === 0) {
      tablaLibro.innerHTML = '<tr><td>No hay libros registrados</td></tr>';
    } else {
      libros.forEach((libro) => {
        const fila = crearFila(libro);
        tablaLibro.appendChild(fila);
      });
    }

    }catch (err) {
    tablaLibro.innerHTML = `<tr><td>Error: ${err.message}</td></tr>`;
    }
};

const guardar = ()=>{
if(!inputAnioP||!inputAutor||!inputNombre){
        alert('error, algun id no se encontro')
    }
    try{
        const nombre = inputNombre.value;
        const autor = inputAutor.value;
        const anioPublicacion = inputAnioP.value;
        if(!nombre||!anioPublicacion||!autor){
            alert('completar campos')
        }
        const metodo = id ? 'PUT' : 'POST';
        const url = id ? `/api/libros/${id}` : '/api/libros';
        
        const respuesta = await fetch(url,{
        headers: 'Content-Type : application/json',    
        body: JSON.stringify({nombre, autor, anioPublicacion})
        })

    }catch(err){
        const errorDatos = err;
        alert(`error: datos no actualizados ${err}`)
    }
};

const limpiar = ()=>{
    inputAnioP.value = '';
    inputAutor.value = '';
    inputNombre.value = '';
    inputId.value = '';
    textoControl.textContent = 'agregar libros';
};

const borrar = async(id)=>{

    try {

        
    } catch (err){
        const errorDatos = err;
        alert(`error: datos no actualizados ${err}`)
    }
};

const prepararEdicion = async()=>{
   inputAnioP = inputAnioP.value;
   inputAutor = inputAutor.value;
   inputNombre = inputNombre.value;
   inputId = inputId.value;
   textoControl.textContent = 'editar libros'
};

const crearFila = ()=>{
    const clon = plantilla.textContent.clonenode(true);
    clon.querySelector('.col-id').textContent = libro.id;
    clon.querySelector('.col-nombre').textContent = libro.nombre;
    clon.querySelector('.col-autor').textContent = libro.autor;
    clon.querySelector('.col-anioPublicacion').textContent = libro.anioPublicacion;
    clon.querySelector('.btnEditar').addEventListener('click',()=>{});
    clon.querySelector('.btnborrrar').addEventListener('click',()=>{});

    return clon;
}

btnBorrar.addEventListener('click', limpiar);
btnGuardar.addEventListener('click', guardar);

cargar();