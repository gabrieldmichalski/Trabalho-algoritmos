alert('VOCÊ ACHOU O LADRÃO DO PATO, COM O OBJETO DOURADO, MAS ELE ESTÁ TE ATACANDO, REVIDE E EVITE SER MORTO PARA GANHAR O JOGO. CLIQUE E USE AS TECLAS "SDF" PARA MATAR-LO.')
const vidaElemento = document.querySelector("#vida")
const vidaJogadorElemento = document.querySelector("#vida-jogador")
const temporizadorElemento = document.querySelector("#temporizador")
const botao = document.querySelector("#botao")
const sequenciaDiv = document.querySelector("#sequencia")
const mensagem = document.querySelector("#mensagem")
const imagem = document.createElement("img");


const DANO_CLIQUE = 2
const DANO_TECLA = 5
const DANO_JOGADOR = 20
const VIDA_FASE_2 = 650
const VIDA_FASE_3 = 400
const VIDA_FASE_4 = 100
const TEMPO_FASE_4 = 12

const teclas = ['S', 'D', 'F']
const sequencias = [
    ['S', 'D'],
    ['D', 'F'],
    ['S', 'D', 'F'],
    ['S', 'F']
]

let vida = 1000
let vidaJogador = 200
let fase = 1
let indiceSequencia = 0
let teclasPressionadas = new Set()
let tempo = TEMPO_FASE_4
let intervalo = null

const acabou = () => vida === 0 || vidaJogador === 0

const sequenciasDaFase = () => {
    if (fase >= 3) {
        return sequencias.filter(s => s.length < teclas.length)
    }
    return sequencias
}

const sequenciaAtual = () => sequenciasDaFase()[indiceSequencia]

const montarSequencia = () => {
    sequenciaDiv.innerHTML = ''

    teclas.forEach(tecla => {
        const span = document.createElement('span')
        const naSequencia = sequenciaAtual().includes(tecla)

        if (naSequencia) {
            span.classList.add('tecla')
            span.innerText = tecla
        } else if (fase >= 2) {
            span.classList.add('tecla')
            span.classList.add('proibida')
            span.innerText = tecla
        } else {
            span.classList.add('vazio')
        }

        sequenciaDiv.appendChild(span)
    })
}

const proximaSequencia = () => {
    teclasPressionadas.clear()
    indiceSequencia = (indiceSequencia + 1) % sequenciasDaFase().length
    montarSequencia()
}

const pararTemporizador = () => {
    clearInterval(intervalo)
}
const iniciarTemporizador = () => {
    botao.disabled = true
    tempo = TEMPO_FASE_4
    temporizadorElemento.innerText = 'Tempo: ' + tempo

    intervalo = setInterval(() => {
        tempo--
        temporizadorElemento.innerText = 'Tempo: ' + tempo

        if (tempo === 0) {
            vidaJogador = 0
            atualizarVidaJogador()
        }
    }, 1000)
}

const atualizarFase = () => {
    let novaFase = 1

    if (vida <= VIDA_FASE_4) {
        novaFase = 4
    } else if (vida <= VIDA_FASE_3) {
        novaFase = 3
    } else if (vida <= VIDA_FASE_2) {
        novaFase = 2
    }

    if (novaFase === fase) return

    const faseAnterior = fase
    fase = novaFase

    if (fase >= 3 && faseAnterior < 3) {
        indiceSequencia = 0
        teclasPressionadas.clear()
    }

    montarSequencia()

    if (fase === 4) {
        iniciarTemporizador()
    }
}

const atualizarVida = () => {
    vidaElemento.innerText = vida
    atualizarFase()

    if (vida === 0) {
        pararTemporizador()
        mensagem.innerText = 'tu é o real nego malandro. Você recuperou o pato dourado, vitória.'
        botao.disabled = true

        if (!document.getElementById('imagemvitoria')) {
            const imagem = document.createElement('img')

            imagem.id = 'imagemvitoria'
            imagem.src = 'pato.jpg'
            imagem.alt = 'Pato Dourado recuperado'

            imagem.style.display = 'block'
            imagem.style.width = '300px'
            imagem.style.maxWidth = '90%'
            imagem.style.margin = '20px auto'
            setTimeout(() => {
            window.location.href = '../index.php'
        }, 7000)

            mensagem.insertAdjacentElement('afterend', imagem)
        }
    }
}

const atualizarVidaJogador = () => {
    vidaJogadorElemento.innerText = 'Sua vida: ' + vidaJogador

    if (vidaJogador === 0) {
        pararTemporizador()
        mensagem.innerText = 'deitou sem sono'
        botao.disabled = true

        setTimeout(() => {
            window.location.href = '../index.php'
        }, 2000)
    }
}

const causarDano = (dano) => {
    if (acabou()) return

    vida = Math.max(0, vida - dano)
    atualizarVida()
}

const errarTecla = () => {
    vidaJogador = Math.max(0, vidaJogador - DANO_JOGADOR)
    atualizarVidaJogador()
    proximaSequencia()
}

const acertouSequencia = () => {
    const sequencia = sequenciaAtual()

    return teclasPressionadas.size === sequencia.length
        && sequencia.every(tecla => teclasPressionadas.has(tecla))
}

const pressionarTecla = (e) => {
    if (acabou() || e.repeat) return

    const tecla = e.key.toUpperCase()
    if (!teclas.includes(tecla)) return

    const sequencia = sequenciaAtual()

    if (fase >= 2 && !sequencia.includes(tecla)) {
        errarTecla()
        return
    }

    teclasPressionadas.add(tecla)

    if (acertouSequencia()) {
        causarDano(DANO_TECLA * sequencia.length)

        if (!acabou()) {
            proximaSequencia()
        }
    }
}

const soltarTecla = (e) => {
    teclasPressionadas.delete(e.key.toUpperCase())
}

botao.addEventListener('click', () => causarDano(DANO_CLIQUE))
document.addEventListener('keydown', pressionarTecla)
document.addEventListener('keyup', soltarTecla)
montarSequencia()