const fs = require('fs')

fs.appendFile('log.txt', 'Programa executado com sucesso!\n', function (err) { // escreve
    if (err) {
        console.log(err)
    }
})