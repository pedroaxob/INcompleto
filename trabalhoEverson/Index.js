
import { variaveis } from "./variaveis.js"
import  { aritmeticos }from "./aritmeticos.js"
import { relacionais } from "./relacionais.js"
import { logicas } from "./logicas.js"
import { ifElse } from "./ifelse.js"
import { caseExercicio } from "./case.js"
import { loops } from "./loop.js"
import { vetor } from "./vetor.js"
import express from 'express'

const app = express()

app.get('/variaveis', (req, res) => {
  let variavel = variaveis()
  res.send("variaveis" + variavel)
})

  

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})


