function fazendoDownload(){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            if (Math.random() < 0.5) {
                resolve("Download concluído!");
            } else {
                reject(new Error("Falha no download."));
            }
        }, 3000);
    });
}

fazendoDownload()
.then(console.log)
.catch(e => console.error(e.message));
