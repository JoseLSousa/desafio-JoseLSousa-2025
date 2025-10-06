class AbrigoAnimais {
  constructor() {
    this.listaAnimais = {
      "Rex": { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      "Mimi": { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      "Fofo": { tipo: "cão", brinquedos: ["BOLA", "RATO", "LASER"] },
      "Zero": { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      "Bola": { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      "Bebe": { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      "Loco": { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] }
    }

    this.brinquedosValidos = ["RATO", "BOLA", "LASER", "NOVELO", "CAIXA", "SKATE"]

  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    if (!this.validarAnimais(ordemAnimais)) return { erro: "Animal inválido" }

    if (!this.validarBrinquedos(brinquedosPessoa1) || !this.validarBrinquedos(brinquedosPessoa2))
      return { erro: "Brinquedo inválido" }

    const pessoa1 = brinquedosPessoa1.split(',')
    const pessoa2 = brinquedosPessoa2.split(',')
    const ordem = ordemAnimais.split(',')

    let contador = [0, 0]
    let resultados = []

    for (let animal of ordem) {
      const { brinquedos } = this.listaAnimais[animal]

      let pessoa1Atende = false
      let pessoa2Atende = false

      if (animal === "Loco") {
        pessoa1Atende = this.adotaLoco(pessoa1, contador[0] > 0)
        pessoa2Atende = this.adotaLoco(pessoa2, contador[1] > 0)
      } else {
        pessoa1Atende = this.contemSubsequencia(pessoa1, brinquedos)
        pessoa2Atende = this.contemSubsequencia(pessoa2, brinquedos)
      }

      const destino = this.decidirDestino(animal, pessoa1Atende, pessoa2Atende, contador)
      resultados.push(`${animal} - ${destino}`)
    }
    resultados.sort((a, b) => {
      const nomeA = a.split(" - ")[0]
      const nomeB = b.split(" - ")[0]
      return nomeA.localeCompare(nomeB)
    })

    return { lista: resultados }
  }
sssds
  validarAnimais(ordemAnimais) {
    const nomes = ordemAnimais.split(',');
    const set = new Set()

    for (let nome of nomes) {
      if (!this.listaAnimais[nome]) {
        return false
      }
      if (set.has(nome)) {
        return false
      }
      set.add(nome)
    }
    return true
  }

  validarBrinquedos(listaPessoa) {
    const items = listaPessoa.split(',');
    const set = new Set()

    for (let item of items) {
      if (!this.brinquedosValidos.includes(item)) return false

      if (set.has(item)) return false
      set.add(item)
    }
    return true
  }

  contemSubsequencia(listaPessoa, listaBrinquedosAnimal) {
    let i = 0
    for (let brinquedo of listaPessoa) {
      if (brinquedo === listaBrinquedosAnimal[i]) {
        i++
        if (i === listaBrinquedosAnimal.length) return true
      }
    }
    return false
  }

  adotaLoco(listaPessoa, jaAdotouOutroAnimal) {
    if (!jaAdotouOutroAnimal) return false
    return this.listaAnimais["Loco"].brinquedos.every(b => listaPessoa.includes(b))
  }

  decidirDestino(animal, pessoa1Atende, pessoa2Atende, contadores) {
    const { tipo } = this.listaAnimais[animal]

    if (!pessoa1Atende && !pessoa2Atende) return "abrigo"

    if (pessoa1Atende && pessoa2Atende)
      if (tipo === "cão" || tipo === "gato") return "abrigo"

    if (pessoa1Atende) {
      if (contadores[0] < 3) {
        contadores[0]++
        return "pessoa 1"
      }
      return "abrigo"
    }

    if (pessoa2Atende) {
      if (contadores[1] < 3) {
        contadores[1]++
        return "pessoa 2"
      }
      return "abrigo"
    }
    return "abrigo"
  }
}

export { AbrigoAnimais as AbrigoAnimais };
