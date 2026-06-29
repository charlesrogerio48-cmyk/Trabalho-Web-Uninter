/* ==========================================
   VALIDAÇÃO DO FORMULÁRIO
========================================== */

// Seleciona o formulário
const formulario = document.getElementById("formContato");

// Resultado da validação
const resultado = document.getElementById("resultado");

// Evento de envio
formulario.addEventListener("submit", function (event) {

    // Impede o envio real do formulário
    event.preventDefault();

    // Captura os valores
    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    // Verifica campos vazios
    if (nome === "" || email === "" || mensagem === "") {

        resultado.style.color = "red";

        resultado.textContent = "Preencha todos os campos.";

        return;
    }

    // Expressão para validar e-mail
    const validarEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validarEmail.test(email)) {

        resultado.style.color = "red";

        resultado.textContent = "Digite um e-mail válido.";

        return;
    }

    // Simulação de envio
    resultado.style.color = "lightgreen";

    resultado.textContent = "Mensagem enviada com sucesso!";

    // Limpa formulário
    formulario.reset();

});


/* ==========================================
   TEMA CLARO / ESCURO
========================================== */

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("light");

    // Altera ícone
    if (document.body.classList.contains("light")) {

        botaoTema.textContent = "☀️";

    } else {

        botaoTema.textContent = "🌙";

    }

});

const sections = document.querySelectorAll(".container");

window.addEventListener("scroll", mostrarSecoes);

mostrarSecoes();

function mostrarSecoes(){

    const trigger = window.innerHeight * 0.85;

    sections.forEach(secao=>{

        const topo = secao.getBoundingClientRect().top;

        if(topo < trigger){

            secao.classList.add("show");

        }

    });

}