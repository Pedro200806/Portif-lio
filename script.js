const telefone = document.getElementById("telefone");
telefone.addEventListener("input", (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length <= 10) {
        e.target.value = valor.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else {
        e.target.value = valor.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    }
});

// Modal ao enviar form
const form = document.getElementById("formContato");
const overlay = document.getElementById("overlay");
const fecharModal = document.getElementById("fecharModal");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    overlay.classList.add("ativo");
});

fecharModal.addEventListener("click", () => {
    overlay.classList.remove("ativo");
    form.reset(); // limpa o formulário
});