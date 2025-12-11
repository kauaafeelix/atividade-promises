function simulacaoPedido(nomeLanche, valor, shouldFail = false){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(shouldFail){
                reject(new Error("Erro no Pedido."));
            }else{
                resolve(`Pedido aprovado e enviado: ${nomeLanche} - R$${valor} `);
            }
        }, 3000);
    })
}

simulacaoPedido("X-Burguer", 15.00)
.then(console.log)
.catch(e => console.error(e.message));