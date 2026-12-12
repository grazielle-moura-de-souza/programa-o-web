const fs = require('fs')

fs.readFile('curso.txt', 'utf-8', function (err, data) { // lê o conteúdo
    console.log(data)
})