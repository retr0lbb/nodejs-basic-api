import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import { router as ProprietarioRouter } from "./controllers/proprietario-controller.js"
import {router as VeiculoRouter} from "./controllers/veiculos-controller.js"

const app = express()

app.use(cors())
app.use(bodyParser.json())

app.use("/proprietario",ProprietarioRouter)
app.use("/veiculo", VeiculoRouter)

export { app }