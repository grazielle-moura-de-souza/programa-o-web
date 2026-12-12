const inquirer = require('inquirer')
const chalk = require('chalk')

function cadastro() {

    const informacoes = inquirer.prompt([
        {
            name: 'nome',
            message: 'Digite seu nome: '
        },
        {
            name: 'curso',
            message: 'Digite seu curso: '
        },
        {
            name: 'instituicao',
            message: 'Digite sua instituição: '
        }

    ]).then(informacoes => {
        console.log(chalk.green('===CADASTRO==='))
        console.log(`Nome: ${informacoes.nome}`)
        console.log(`Curso: ${informacoes.curso}`)
        console.log(`Instituição: ${informacoes.instituicao}`)
    })

}
cadastro()