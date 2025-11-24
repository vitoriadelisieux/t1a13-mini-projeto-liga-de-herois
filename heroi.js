import { Personagem } from './personagem.js'
// extends { nome da classe}
export class Heroi extends Personagem {
    constructor(nome, poder, pontos ) {
        // super{}
        super(nome, poder)
        this.pontos = pontos;
    }

    // calcular media pontos
    calcularMediaPontos() {
        //ordernar 
        let pontosOrdenados = []
        if (this.pontos){
            pontosOrdenados = this.pontos.sort(function(a, b){
                return a - b
            })
        }// 5 - fatiar
        // slice
        let pontosValidos = pontosOrdenados.slice(0, 5)

        let soma = pontosValidos.reduce(function(contador, ponto){
        return contador + ponto
        }, 0)
        return soma / pontosValidos.length
    }
    // classificar 
classificar(){
    let media = this.calcularMediaPontos()

    if(media <= 30) {
        return "Inicinte"
    }

    if(media <= 70) {
        return "Intermediário"
    }

    return "Lendário"
}
    // getResumo

}