document.addEventListener('DOMContentLoaded', () => {
    const selectSeccion = document.getElementById('seccion');
    const tablaAlumnos = document.getElementById('tablaAlumnos');
    const btnAgregar = document.getElementById('btnAgregar');
    const btnEditar = document.getElementById('btnEditar');
    const btnEliminar = document.getElementById('btnEliminar');

    const modalEstudiante = document.getElementById('modalEstudiante');
    const modalTitulo = document.getElementById('modalTitulo');
    const formEstudiante = document.getElementById('formEstudiante');
    const btnCancelar = document.getElementById('btnCancelar');

    let estudianteSeleccionado = null;

    cargarSecciones();

    function cargarSecciones() {
        fetch('php/cargar_secciones.php')
            .then(response => response.json())
            .then(secciones => {
                selectSeccion.innerHTML = '<option value="">Seleccione una sección...</option>';
                secciones.forEach(seccion => {
                    const option = document.createElement('option');
                    option.value = seccion.id_seccion;
                    option.textContent = seccion.nombre;
                    selectSeccion.appendChild(option);
                });
            })
            .catch(error => console.error('Error al cargar secciones:', error));
    }

    selectSeccion.addEventListener('change', () => {
        const idSeccion = selectSeccion.value;
        estudianteSeleccionado = null;
        if (idSeccion) {
            cargarAlumnos(idSeccion);
        } else {
            tablaAlumnos.innerHTML = '';
        }
    });

    function cargarAlumnos(idSeccion) {
        const formData = new FormData();
        formData.append('id_seccion', idSeccion);

        fetch('php/cargar_estudiantes.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            renderizarTabla(data);
        })
        .catch(error => {
            console.error('Error al cargar estudiantes:', error);
            tablaAlumnos.innerHTML = '<tr><td colspan="9" style="text-align:center; color:red;">Error al cargar datos</td></tr>';
        });
    }

    function renderizarTabla(estudiantes) {
        tablaAlumnos.innerHTML = '';

        if (estudiantes.length === 0) {
            tablaAlumnos.innerHTML = '<tr><td colspan="9" style="text-align:center;">No hay alumnos inscritos en esta sección</td></tr>';
            return;
        }

        estudiantes.forEach((estudiante, index) => {
            const tr = document.createElement('tr');

            const badgeGenero = estudiante.genero === 'F' 
                ? `<span class="badge-f">F</span>` 
                : `<span class="badge-m">M</span>`;

            const badgeEstado = `<span class="badge-activo">Activo</span>`;

            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${estudiante.nie}</td>
                <td>${estudiante.apellidos}</td>
                <td>${estudiante.nombres}</td>
                <td>${badgeGenero}</td>
                <td>${estudiante.fecha_nacimiento || ''}</td>
                <td>${estudiante.edad || 0}</td>
                <td>${estudiante.direccion || 'null'}</td>
                <td>${badgeEstado}</td>
            `;

            tr.addEventListener('click', () => {
                const filaSeleccionada = document.querySelector('.selected-row');
                if (filaSeleccionada) {
                    filaSeleccionada.classList.remove('selected-row');
                }
                
                tr.classList.add('selected-row');
                estudianteSeleccionado = estudiante;
            });

            tablaAlumnos.appendChild(tr);
        });
    }

    btnAgregar.addEventListener('click', () => {
        formEstudiante.reset();
        document.getElementById('txtCorrelativo').value = '';
        modalTitulo.textContent = 'Agregar Estudiante';
        modalEstudiante.showModal();
    });

    btnEditar.addEventListener('click', () => {
        if (!estudianteSeleccionado) {
            alert('Por favor, haga clic sobre la fila de un estudiante para seleccionarlo antes de editar.');
            return;
        }
        
        modalTitulo.textContent = 'Editar Estudiante';
        
        const idCorrecto = estudianteSeleccionado.correlativo || estudianteSeleccionado.id_alumno || estudianteSeleccionado.id;
        document.getElementById('txtCorrelativo').value = idCorrecto;
        
        document.getElementById('txtNie').value = estudianteSeleccionado.nie;
        document.getElementById('txtApellidos').value = estudianteSeleccionado.apellidos;
        document.getElementById('txtNombres').value = estudianteSeleccionado.nombres;
        document.getElementById('txtFechaNacimiento').value = estudianteSeleccionado.fecha_nacimiento || '';
        document.getElementById('txtDireccion').value = estudianteSeleccionado.direccion || '';
        document.getElementById('txtEstado').value = estudianteSeleccionado.estado || 'Activo';

        const generos = document.getElementsByName('rdGenero');
        generos.forEach(radio => {
            if (radio.value === estudianteSeleccionado.genero) {
                radio.checked = true;
            }
        });

        modalEstudiante.showModal();
    });

    btnCancelar.addEventListener('click', () => {
        modalEstudiante.close();
    });

    formEstudiante.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const correlativo = document.getElementById('txtCorrelativo').value;
        const url = correlativo ? 'php/editar.php' : 'php/guardar.php';
        
        const formData = new FormData(formEstudiante);
        formData.append('id_seccion', selectSeccion.value);

        const generoSeleccionado = document.querySelector('input[name="rdGenero"]:checked').value;
        formData.set('genero', generoSeleccionado);

        if (correlativo) {
            formData.set('correlativo', correlativo);
            formData.set('id_alumno', correlativo);
            formData.set('id', correlativo);
        }

        fetch(url, {
            method: 'POST',
            body: formData
        })
        .then(response => response.text())
        .then(resultado => {
            // Si el servidor responde con "Correcto" o con un JSON que tiene datos de alumno (contiene "nie")
            if (resultado.trim() === "Correcto" || resultado.includes('"nie"') || resultado.includes('success')) {
                modalEstudiante.close();
                cargarAlumnos(selectSeccion.value);
                estudianteSeleccionado = null;
            } else {
                alert("Servidor respondió: " + resultado);
            }
        })
        .catch(error => alert('Error en la petición Fetch: ' + error));
    });

    btnEliminar.addEventListener('click', () => {
        if (!estudianteSeleccionado) {
            alert('Por favor, haga clic sobre la fila de un estudiante para seleccionarlo antes de eliminar.');
            return;
        }
        
        const idCorrecto = estudianteSeleccionado.correlativo || estudianteSeleccionado.id_alumno || estudianteSeleccionado.id;

        if (confirm(`¿Está seguro que desea eliminar al estudiante ${estudianteSeleccionado.nombres} ${estudianteSeleccionado.apellidos}?`)) {
            const formData = new FormData();
            formData.append('correlativo', idCorrecto);
            formData.append('id_alumno', idCorrecto);
            formData.append('id', idCorrecto);

            fetch('php/eliminar.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(resultado => {
                if (resultado.trim() === "Correcto" || resultado.includes('success') || resultado.includes('true')) {
                    cargarAlumnos(selectSeccion.value);
                    estudianteSeleccionado = null;
                } else {
                    alert("Servidor respondió al eliminar: " + resultado);
                }
            })
            .catch(error => alert('Error al eliminar: ' + error));
        }
    });
});