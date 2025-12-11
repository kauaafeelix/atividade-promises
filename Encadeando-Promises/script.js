function verificaLogin (usuario, senha){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            if(usuario === "admin" && senha === "1234"){
                resolve("Login bem-sucedido!");
            }else{
                reject(new Error("Credenciais inválidas."));
            }
        })
});
}

verificaLogin("admin", "1234")
.then(console.log)
.catch(e => console.error(e.message));