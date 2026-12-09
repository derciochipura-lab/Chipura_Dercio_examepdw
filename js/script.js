/* Página de serviços */

let servico = document.getElementById("servico");
let consultar = document.getElementById("consultar");
let resultado = document.getElementById("resultado");

if (servico != null) {

    servico.addEventListener("change", function() {
        resultado.textContent = "Serviço seleccionado.";
    });

}

if (consultar != null) {

    consultar.addEventListener("click", function() {

        if (servico.value == "") {
            resultado.textContent = "Escolha um serviço primeiro.";
        } else {
            resultado.textContent =
                "Preço estimado: " + servico.value + " MT";
        }

    });

}

/* Validação do formulário */

let formulario = document.getElementById("formulario");

if (formulario != null) {

    formulario.addEventListener("submit", function(event) {

        let nome = document.getElementById("nome").value.trim();
        let email = document.getElementById("email").value.trim();
        let telefone = document.getElementById("telefone").value.trim();
        let data = document.getElementById("data").value;
        let assunto = document.getElementById("assunto").value;
        let mensagem = document.getElementById("mensagem").value.trim();

        let erro = "";

        if (nome == "" || email == "" || telefone == "" ||
            data == "" || assunto == "" || mensagem == "") {

            erro = "Por favor, preencha todos os campos.";

        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {

            erro = "Introduza um email válido.";

        } else if (!/^(83|84|85|86|87)[0-9]{7}$/.test(telefone)) {

            erro = "Introduza um telefone válido.";

        }

        if (erro != "") {
            event.preventDefault();
            alert(erro);
        }

    });

}
