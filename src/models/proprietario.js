import { db, Sqlz } from "./db.js";

const Proprietario = db.define("proprietario", {
    id_proprietario: {
        type: Sqlz.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    nome: {
        type: Sqlz.TEXT
    },
    cpf: {
        type: Sqlz.TEXT
    }
})

Proprietario.sync({ force: false })

export { Proprietario }