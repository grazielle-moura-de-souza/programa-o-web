const x = 10
const y = "Algum texto"
const z = [1, 2]
console.log(x, y, z)

// contagem de impressões

console.count(`O valor de x é: ${x}, contagem:`)
console.count(`O valor de x é: ${x}, contagem`)

// variável de string

console.log("O nome dele é %s, ele é programador", y)

//Lipar console

setTimeout(() => {
    console.clear()
}, 2000)