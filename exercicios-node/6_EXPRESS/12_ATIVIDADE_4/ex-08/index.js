const inquirer = require('inquirer')

function menorMaior() {
    const status = inquirer.prompt([
        {
            name: 'idade',
            message: 'Informe sua idade: '
        }
    ]).then(status => {
        if (status.idade >= 18) {
            console.log('Você é maior de idade.')
        } else {
            console.log('Você é menor de idade.')
        }
    })
}
menorMaior()