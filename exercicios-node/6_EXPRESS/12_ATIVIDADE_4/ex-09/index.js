const inquirer = require('inquirer')
const chalk = require('chalk')

function tecnologia() {
    const resposta = inquirer.prompt([
        {
            name: 'tecnologia',
            message: 'Informe um nome de uma tecnologia: '
        }
    ]).then(resposta => {
        console.log(chalk.green(`Você escolheu estudar ${chalk.yellow(resposta.tecnologia)}`))
    })
}
tecnologia()