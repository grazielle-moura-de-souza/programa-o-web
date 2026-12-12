const inquirer = require('inquirer')
const chalk = require('chalk')
const fs = require('fs')

function menu() {
    const answers = inquirer.prompt([
        {
            type: 'list',
            name: 'options',
            message: 'O que você deseja fazer?',
            choices: [
                {
                    name: 'Criar Conta',
                    value: 1
                },
                {
                    name: 'Consultar Saldo',
                    value: 2
                },
                {
                    name: 'Depositar',
                    value: 3
                },
                {
                    name: 'Sacar',
                    value: 4
                },
                {
                    name: 'Sair',
                    value: 5
                }
            ]
        }
    ]).then(answers => {

        if (answers.options === 1) {

            console.log(chalk.bgGreen('Parabéns por escolher nosso banco!'))
            console.log(chalk.green('Digite as opções da sua conta a seguir'))

            inquirer.prompt([
                {
                    name: 'nome',
                    message: 'Digite um nome para sua conta:'
                }
            ]).then(answers => {
                fs.readFile('contas.txt', 'utf-8', function (err, data) {
                    if (data.includes(answers.nome)) {
                        console.log(chalk.bgRed('Essa conta já existe! Tente novamente.'))
                        menu()
                    } else {
                        fs.appendFile('contas.txt', answers.nome + ';0\n', function (err) {
                            console.log(chalk.green('Parabéns, sua conta foi criada!'))
                            menu()
                        })
                    }
                })
            })
        }

        if (answers.options === 2) {
            inquirer.prompt([
                {
                    name: 'saldo',
                    message: 'Qual o nome da sua conta?'
                }
            ]).then(answers => {

                fs.readFile('contas.txt', 'utf-8', function (err, data) {

                    const contas = data.split('\n')
                    const conta = contas.find(linha => linha.includes(answers.saldo))

                    if (conta) {
                        const saldo = conta.split(';')[1]
                        console.log(chalk.bgBlue(`Olá, o saldo da sua conta é: R$ ${saldo}`))
                        menu()
                    } else {
                        console.log(chalk.bgRed('Essa conta não existe, escolha outra conta.'))
                        menu()
                    }
                })

            })

        }

        if (answers.options === 3) {
            inquirer.prompt([
                {
                    name: 'depositar',
                    message: 'Qual o nome da sua conta? '
                },
                {
                    name: 'valor',
                    message: 'Quanto você deseja depositar? '
                }

            ]).then(answers => {

                fs.readFile('contas.txt', 'utf-8', function (err, data) {

                    const contas = data.split('\n')
                    const conta = contas.find(linha => linha.includes(answers.depositar))

                    if (conta) {

                        const saldo = conta.split(';')[1]
                        const novoSaldo = Number(saldo) + Number(answers.valor)

                        const novaConta = answers.depositar + ';' + novoSaldo
                        const novoData = data.replace(conta, novaConta)

                        fs.writeFile('contas.txt', novoData, function (err) {
                            console.log(chalk.green(`Foi depositado o valor de ${answers.valor}R$ na sua conta.`))
                            menu()
                        })

                    } else {
                        console.log(chalk.red(`Essa conta não existe. Escolha outro nome!`))
                        menu()
                    }

                })
            })
        }

        if (answers.options === 4) {
            inquirer.prompt([
                {
                    name: 'sacar',
                    message: 'Qual o nome da sua conta?'
                },
                {
                    name: 'quanto',
                    message: 'Quanto você deseja sacar?'
                }
            ]).then(answers => {

                fs.readFile('contas.txt', 'utf-8', function (err, data) {

                    const contas = data.split('\n')
                    const conta = contas.find(linha => linha.includes(answers.sacar))

                    if (conta) {
                        const quanto = conta.split(';')[1]

                        if (Number(answers.quanto) > Number(quanto)) {
                            console.log(chalk.red('Valor Indisponível!'))
                            menu()
                        } else {
                            const novoSaldo = Number(quanto) - Number(answers.quanto)

                            const novaConta = answers.sacar + ';' + novoSaldo
                            const novoData = data.replace(conta, novaConta)

                            fs.writeFile('contas.txt', novoData, function (err) {
                                console.log(chalk.green(`Foi realizado um saque no valor de ${answers.quanto} da sua conta`))
                                menu()
                            })
                        }

                    } else {
                        console.log(chalk.red('Essa conta não existe. Escolha outro nome!'))
                        menu()
                    }

                })

            })
        }

        if (answers.options === 5) {
            console.log(chalk.green('Até logo!'))
        }

    })
}
menu()
