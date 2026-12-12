const readlinie = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

readlinie.question('Qual é a sua linguagem preferida?'), (language) => {
    if (language === "Phyton") {
        console.log('Isso nem é linguagem!')
    } else {
        console.log(`A minha linguagem preferida é: ${language}`)
    }
    readlinie.close()
}
                                  