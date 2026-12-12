const inquirer = require('inquirer')

function curso() {
    const answers = inquirer.prompt([
        {
            name: 'nome',
            message: 'Qual é o seu curso?'
        }
    ]).then(answers => {
        console.log(`Você está cursando ${answers.nome}.`)
    })
}
curso()