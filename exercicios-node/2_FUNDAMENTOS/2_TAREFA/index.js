const inquirer = require('inquirer')
const chalk = require('chalk')

inquirer.prompt([
    {
        name: 'p1',
        message: 'Qual seu nome?'
    },
    {
        name: 'p2',
        message: 'Qual sua idade?'
    },
]).then((respostas) => {
    console.log(chalk.bgYellow.black(respostas.p1));
    console.log(chalk.bgYellow.black(respostas.p2));
}).catch(err => console.log(err))