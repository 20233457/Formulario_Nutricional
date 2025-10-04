document.getElementById("Evaluacion").addEventListener("submit", function(e) {
    e.preventDefault();


    //Datos del formulario
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const sexo = document.getElementById("sexo").value;
    const peso = document.getElementById("peso").value;
    const altura = document.getElementById("altura").value;
    const cintura = document.getElementById("cintura").value;

    const alturaM = altura / 100;

    //Cálculo IMC
    const imc = peso / (alturaM * alturaM);

    //Clasificación IMC
    let clasificacion = "";
    if (imc < 18.5) {
        clasificacion = '<span class="badge bg-warning-subtle border-warning-subtle text-warning-emphasis rounded-pill">Peso bajo</span>';
    } else if (imc < 24.9) {
        clasificacion = '<span class="badge bg-success-subtle border-success-subtle text-success-emphasis rounded-pill">Peso normal</span>';
    } else if (imc < 29.9) {
        clasificacion = '<span class="badge bg-warning-subtle border-warning-subtle text-warning-emphasis rounded-pill">ligero Sobrepeso</span>';
    } else {
        clasificacion = '<span class="badge bg-danger-subtle border-danger-subtle text-danger-emphasis rounded-pill">Obesidad</span>';
    }

    //Cálculo índice cintura/altura (ICA)
    let ica = null;
    let riesgo = "";
    if (!isNaN(cintura)) {
        ica = cintura / altura;
        if ((sexo === "hombre" && ica > 0.5) || (sexo === "mujer" && ica > 0.5)) {
            riesgo = '<span class="badge bg-danger-subtle border-danger-subtle text-danger-emphasis rounded-pill">Riesgo cardiometabólico alto</span>';
        } else {
            riesgo = '<span class="badge bg-success-subtle border-success-subtle text-success-emphasis rounded-pill">Riesgo cardiometabólico bajo</span>';
        }
    }

    //Resultado
    let resultadoHTML = `<h3>Resultados para ${nombre}</h3>
        <p><b>Edad:</b> ${edad} años</p>
        <p><b>Sexo:</b> ${sexo}</p>
        <p><b>IMC:</b> ${imc.toFixed(2)} ${clasificacion}</p>
    </div>`;

    if (ica !== null) {
        resultadoHTML += `<p><b>Índice Cintura/Altura:</b> ${ica.toFixed(2)} ${riesgo}</p>`;
    }

    document.getElementsByClassName("btn btn-primary disabled")[0].classList.remove("disabled");

    // Boton guardado
    resultadoHTML += `<div>
    <button class="btn btn-primary" id="guardar">Guardar Resultados</button>
    <p></p>
    </div>`;
    document.getElementById("resultado").innerHTML = resultadoHTML;

    // Guardar paciente
    function guardarPaciente(paciente) {
      const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
      pacientes.push(paciente);
      localStorage.setItem("pacientes", JSON.stringify(pacientes));
    }

    const paciente = {
        nombre: nombre,
        edad: edad,
        sexo: sexo,
        peso: peso,
        altura: altura,
        cintura: cintura,
        imc: imc.toFixed(2),
        clasificacion: clasificacion,
        ica: ica !== null ? ica.toFixed(2) : null,
        riesgo: riesgo
    };

    guardarPaciente(paciente);
});