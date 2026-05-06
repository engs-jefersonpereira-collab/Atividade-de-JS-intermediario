let lista_nomes = ["Jeferson", "Dionatan", "Leidi", "celma", "Jefe", "carlos"]

const lista = document.getElementById("lista")
const input = document.getElementById("texto")

function renderizar(array = lista_nomes){
    lista.innerHTML = ""

    for(let nome of array){
        let li = document.createElement("li")
        li.innerText = nome
        lista.appendChild(li)
    }
}

renderizar()

document.getElementById("final").onclick = function(){
    if(input.value){
        lista_nomes.push(input.value)
        input.value = ""
        renderizar()
    }
}

document.getElementById("inicio").onclick = function(){
    if(input.value){
        lista_nomes.unshift(input.value)
        input.value = ""
        renderizar()
    }
}

document.getElementById("removerUltimo").onclick = function(){
    lista_nomes.pop()
    renderizar()
}

document.getElementById("removerPrimeiro").onclick = function(){
    lista_nomes.shift()
    renderizar()
}

function contarMaisDe5(){
    let contador = 0

    for(let nome of lista_nomes){
        if(nome.length > 5){
            contador++
        }
    }

    alert("Quantidade: " + contador)
}

function mostrarMaiusculo(){
    lista.innerHTML = ""

    lista_nomes.forEach(function(nome){
        let li = document.createElement("li")
        li.innerText = nome.toUpperCase()
        lista.appendChild(li)
    })
}

function filtrarNomes(){
    let filtrados = lista_nomes.filter(function(nome){
        return nome.length > 5
    })

    renderizar(filtrados)
}

function mapMaiusculo(){
    let novos = lista_nomes.map(function(nome){
        return nome.toUpperCase()
    })

    renderizar(novos)
}