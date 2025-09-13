import { DECIMAL, INTEGER, TEXT } from "sequelize";
import { db } from "./db.js";

const Veiculo = db.define("veiculo", {
    id_veiculo: {
        type: INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    placa: {
        type: TEXT
    },
    ano: {
        type: INTEGER
    },
    mensalidade: {
        type: DECIMAL(10, 2)
    },
    fk_proprietario: {
        type: INTEGER,
        references: {model: "Proprietarios", key: "id_proprietario"},
        onDelete: "CASCADE",
        allowNull: false
    }
})

Veiculo.sync({force: true})

export {Veiculo}