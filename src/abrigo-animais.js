class Animal {
  constructor(nome, tipo, brinquedo) {
    this.nome = nome;
    this.tipo = tipo;
    this.brinquedo = brinquedo;
  }
}

class AbrigoAnimais {
  constructor() {
    this.animais = [
      new Animal("Rex", "cão", ["RATO", "BOLA"]),
      new Animal("Mimi", "gato", ["BOLA", "LASER"]),
      new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]),
      new Animal("Zero", "gato", ["RATO", "BOLA"]),
      new Animal("Bola", "cão", ["CAIXA", "NOVELO"]),
      new Animal("Bebe", "cão", ["LASER", "RATO", "BOLA"]),
      new Animal("Loco", "jabuti", ["SKATE", "RATO"])
    ];
  }

  brinquedoAnimal(brinquedosPessoa, animal) {
    if (animal.nome === "Loco") {
      return brinquedosPessoa.some(b => animal.brinquedo.includes(b)) ? 1 : 0;
    }
    let index = 0;
    for (let i = 0; i < brinquedosPessoa.length; i++) {
      if (brinquedosPessoa[i] === animal.brinquedo[index]) {
        index++;
      }
      if (index === animal.brinquedo.length) break;
    }
    return index === animal.brinquedo.length ? 1 : 0;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let pessoa1 = [];
    let pessoa2 = [];
    let abrigo = [];
    let qtdPessoa1 = 0;
    let qtdPessoa2 = 0;

    const listaBrinquedos1 = brinquedosPessoa1.split(",");
    const listaBrinquedos2 = brinquedosPessoa2.split(",");
    const listaAnimais = typeof ordemAnimais === "string" ? ordemAnimais.split(",") : ordemAnimais;

    for (let i = 0; i < listaAnimais.length; i++) {
      const nomeAnimal = listaAnimais[i];
      const animal = this.animais.find(a => a.nome === nomeAnimal);
      if (!animal) return { erro: "Animal inválido" };

      let adotar1 = false;
      let adotar2 = false;

      if (this.brinquedoAnimal(listaBrinquedos1, animal) === 1 && qtdPessoa1 < 3) adotar1 = true;
      if (this.brinquedoAnimal(listaBrinquedos2, animal) === 1 && qtdPessoa2 < 3) adotar2 = true;

      if (animal.tipo === "gato" && adotar1 && adotar2) {
        abrigo.push(`${animal.nome} - abrigo`);
      } else if (adotar1) {
        pessoa1.push(`${animal.nome} - pessoa 1`);
        qtdPessoa1++;
      } else if (adotar2) {
        pessoa2.push(`${animal.nome} - pessoa 2`);
        qtdPessoa2++;
      } else {
        abrigo.push(`${animal.nome} - abrigo`);
      }
    }

    const listaFinal = [...pessoa1, ...pessoa2, ...abrigo].sort();
    return { lista: listaFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
