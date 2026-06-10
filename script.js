// referencia para o  campo de tela 

// ele vai colocar o valor correto 
const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}

// limpar a tela 
function  limparTela(){
    tela.value = ""
}

// apagar o último caratere
function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

// calcular resultado 

function calcularResultado(){
    //tentar executar um codigo 
    try {
        tela.value = eval(tela.value)

}catch(erro){
        tela.value = "DIGITA CERTO"
}
}

// para aceitar no mouse tbm 
document.addEventListener("keydown", function(evento){
    const tecla = evento.key;
    if ("0123456789+-x/.".includes(tecla)){
        adicionarValor(tecla)
    }
    // para aparecer o resultado apertando enter
    if(tecla === "Enter" || tecla === "="){
        calcularResultado();
    }

    if(tecla === "Escape"){
        limparTela();
    }

    if(tecla === "Backspace"){
        apagarUltimo();
    }
})