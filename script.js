function calcularRankeada() {
    let vitorias = parseInt(document.querySelector("#vitorias").value)
    let derrotas = parseInt(document.querySelector("#derrotas").value)
    let exibirHeroi = document.querySelector("#resultado")

    let saldoVitorias = vitorias - derrotas
    let nivel = ""
    let mensagem = ""

    if(saldoVitorias <= 10){

        nivel = "Ferro"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem

    }else if(saldoVitorias >= 11 && saldoVitorias <= 20){
        
        nivel = "Bronze"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem
        
    }else if(saldoVitorias >= 21 && saldoVitorias <= 50){
        
        nivel = "Prata"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem
        
    }else if(saldoVitorias >= 51 && saldoVitorias <= 80){
        
        nivel = "Ouro"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem
        
    }else if(saldoVitorias >= 81 && saldoVitorias <= 90){
        
        nivel = "Diamante"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem
        
    }else if(saldoVitorias >= 91 && saldoVitorias <= 100){
        
        nivel = "Lendário"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem
        
    }else if(saldoVitorias >= 101){
        
        nivel = "Imortal"
        mensagem = `O Herói tem de saldo <strong>${saldoVitorias}</strong> e está no nível de <strong>${nivel}</strong>`
        exibirHeroi.innerHTML = mensagem
        
    }


}