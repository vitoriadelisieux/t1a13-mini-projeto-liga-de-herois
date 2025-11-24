// exportacao nomeada
export class Personagem {
    constructor(nome, poder){
        this.nome = nome;
        this.poder = poder;
    }

    getInfo() {
        return `${this.nome} - poder: ${this.poder}` 
    }
}

