const chalk = require ('chalk')
const inquirer = require ('inquirer')

inquirer.prompt([
    { name: 'p1', message: 'Qual seu nome?' },
    { name: 'p2', message: 'Qual a sua idade?' },
  ])
  .then((answers) => {
    console.log(answers)
    console.log(chalk.black.bgYellow(`Olá ${answers.p1}, você têm ${answers.p2} anos`))

  })
  .catch((err) => {
    console.log(err)
  })