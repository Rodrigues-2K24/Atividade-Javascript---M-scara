
function mascaraCep(valor) {
    return valor
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1-$2")
        .replace(/(-\d{3})\d+?$/, "$1");
}

function mascaraCpf(valor) {
    return valor
        .replace(/\D/g, "")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})/, "$1-$2")
        .replace(/(-\d{2})\d+?$/, "$1");
}


function mascaraTelefone(valor) {
    return valor
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d)(\d{4})(\d)/, "$1 $2-$3")
        .replace(/(-\d{4})\d+?$/, "$1");
}

function mascaraCnpj(valor) {
    return valor
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1/$2")
        .replace(/(\d{4})(\d)/, "$1-$2")
        .replace(/(-\d{2})\d+?$/, "$1");
}


function mascaraCodigo(valor) {
    return valor
        .replace(/[^a-zA-Z0-9/._]/g, "")
        .replace(/(\d{2})([a-zA-Z])/, "$1_$2")
        .replace(/([a-zA-Z]{2})(\/)/, "$1$2")
        .replace(/(\/\/)(\d{3})/, "$1$2")
        .replace(/(\d{3})(-)/, "$1-$2")
        .replace(/(-\d{3})(\.)/, "$1.$2")
        .replace(/(\.|\d)(\d{3})/, "$1.$2")
        .substring(0, 19);
}

function aplicarMascara(input, mascaraFuncao) {
    input.addEventListener('input', function(e) {
        const posicaoCursor = e.target.selectionStart;
        const valorAntigo = e.target.value;
        const valorNovo = mascaraFuncao(valorAntigo);
        
        e.target.value = valorNovo;
        
    
        const novaposicao = posicaoCursor + (valorNovo.length - valorAntigo.length);
        e.target.setSelectionRange(novaposicao, novaposicao);
    });
}

function mostrarSucesso() {
    const formContainer = document.getElementById('form-container');
    const successMessage = document.getElementById('success-message');
    
    formContainer.style.display = 'none';
    successMessage.classList.add('show'); }