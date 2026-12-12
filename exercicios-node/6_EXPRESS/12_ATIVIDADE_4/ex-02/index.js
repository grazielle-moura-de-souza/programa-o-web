const minimist = require('minimist')
const argv = minimist(process.argv.slice(2))
const cidade = argv.cidade
const estado = argv.estado

console.log(`Você informou a cidade ${cidade}, localizada no estado de ${estado}. `)