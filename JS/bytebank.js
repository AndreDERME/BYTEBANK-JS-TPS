let saldo = 3000;

const elementoSaldo = document.querySelector (".saldo-valor .valor"); 
elementoSaldo.textContent = saldo;
//criou esse const para novas transacoes;
const elementoFormulario = document.querySelector (".block-nova-transacao form");
elementoFormulario.addEventListener("submit", function(event){
    event.preventDefault();
    if (!elementoFormulario.checkValidity()) {
        alert ("Por favor, insira as informações corretas");
        return;
    }

    const inputTipoTransacao = elementoFormulario.querySelector ("#tipoTransacao");
    const inputValor = elementoFormulario.querySelector ("#valor");
    const inputData = elementoFormulario.querySelector ("#data");

    //ele armazena oq esta no campo com value;
    let tipoTransacao = inputTipoTransacao.value;
    let valor = inputValor.value;
    let data = inputData.value;

    if (tipoTransacao === "Depósito") {
        saldo += valor;   
    }
    else if (tipoTransacao === "Transferência" || tipoTransacao === "Pagamento de Boleto"){
        
        saldo -= valor;
    }
    else {
        alert ("Tipo de transação invalido")
        return;
    }

    elementoFormulario.textContent = saldo;

    //armazena aqui nesse objeto criado;
    const novaTransacao = {
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data,
    }
    console.log (novaTransacao);

    //resetou para que o usuario faça outra transacao;
    elementoFormulario.reset();
});

    
