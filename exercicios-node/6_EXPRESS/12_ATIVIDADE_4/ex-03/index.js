const fs = require('fs')

fs.writeFile('aluno.txt', 'Estou aprendendo Node.js', (err) => {  // cria arquivos
    console.log('')
    setTimeout(function () {
        console.log('Arquivo criado com sucesso!')
    }, 3000)
})