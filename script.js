function mudarTela(numero) {
    // Esconde todas as telas
    document.querySelectorAll(".tela").forEach(t => {
        t.classList.remove("ativa");
    });

    // Mostra a tela escolhida
    document.getElementById(`tela${numero}`).classList.add("ativa");
}