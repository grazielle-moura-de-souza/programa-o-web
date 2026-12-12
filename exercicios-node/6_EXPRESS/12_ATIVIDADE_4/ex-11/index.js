const inquirer = require('inquirer')
const chalk = require('chalk')
const fs = require('fs')

function infos() {

    const coisas = inquirer.prompt([
        {
            name: 'nome',
            message: 'Digite seu nome:'
        },
        {
            name: 'profissao',
            message: 'Digite sua profissão: '
        }
    ]).then(coisas => {

        fs.writeFileSync('cadastro.txt', `Nome: ${coisas.nome} \n Profissão: ${coisas.profissao}`)
        console.log(chalk.green('Cadastro salvo com sucesso!'))

    })


}

infos()