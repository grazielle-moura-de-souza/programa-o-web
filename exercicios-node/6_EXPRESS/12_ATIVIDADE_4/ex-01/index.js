const minimist = require('minimist')  // importo o recurso minimist
const args = minimist(process.argv.slice(2)) // pega parte de uma linha a parir da 2º posição
const produto = String(args.produto)
const preco = Number(args.preco)

console.log(`Produto: ${produto}`)
console.log(`Preço: ${preco}`)