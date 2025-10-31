// //CRIAR UMA CLASSE

// class Hamburguer { // Nome da CLASSE tem que iniciar com MAIUSCULO
//     preco; //Propriedade
//     carne; //Propriedade
//     peso;  //Propriedade

//     constructor(pPreco, pCarne, pPeso) { // VAI CONSTRUIR O OBJETO -- pPreco (Parametro Preco)
//         this.preco = pPreco;  //Parametro // THIS == ESSE AQUI**
//         this.carne = pCarne;  //Parametro
//         this.peso = pPeso;    //Parametro
//     }
//     consultarImposto(percentual){ //MÉTODO == AÇÃO QUE FAZ (FUNÇÃO)
//         return this.preco * percentual;
//     }

//     consultarGorjeta(){ //MÉTODO == AÇÃO QUE FAZ (FUNÇÃO)
//         return this.preco * 0.1
//     }
// }

// //INSTANCIANDO

// let xSalada = new Hamburguer(22, 'Bovina', 180) // New == INSTANCIANDO OBJETO == DANDO VALOR 
// let xBacon = new Hamburguer(29, 'Bovina', 200)

// //xSalada é um OBJETO

// console.log(xSalada);
// console.log(xSalada.consultarGorjeta()); // IMPOSTO QUE TEM SOBRE O X SALA
// console.log(xBacon);
// console.log(xBacon.consultarGorjeta().toFixed(2)); // toFixed ( TIRAR CASAS DECIMAIS )

class Veiculo {
    marca;
    modelo;
    ano;
    preco;

    constructor(pMarca, pModelo, pAno, pPreco) {
        this.marca = pMarca;
        this.modelo = pModelo;
        this.ano = pAno;
        this.preco = pPreco;
    }
}

class Carro extends Veiculo { // CLASSE CARRO "extends" > HERDA a CLASSE VEÍCULO (extends == herda)
    qtdRodas;
    qtdPortas;

    constructor(pMarca, pModelo, pAno, pPreco, pQtdRodas, pQtdPortas) { // Obrigartório por os params da classe PAI
        super(pMarca, pModelo, pAno, pPreco); // Pega parametros da classe PAI -- Que seria a classe CARRO
        this.qtdRodas = pQtdRodas;
        this.qtdPortas = pQtdPortas;
    }
}

class Aviao extends Veiculo {
    qtdTurbina;

    constructor(pMarca, pModelo, pAno, pPreco, pQtdTurbina) { // Obrigartório por os params da classe PAI
        super(pMarca, pModelo, pAno, pPreco); // Pega parametros da classe PAI -- Que seria a classe CARRO
        this.qtdTurbina = pQtdTurbina;
    }
}

const palio = new Carro('Fiat', 'Palio Fire', 2008, 20000, 4, 2);
const boing762 = new Aviao('Boing', '762', 1995, 20, 4);

