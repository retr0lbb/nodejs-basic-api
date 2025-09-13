import Sqlz from "sequelize"

const db = new Sqlz("estacionamento", "root", "root", {
    host: "localhost",
    port: 3306,
    dialect: "mysql"
})


export { db, Sqlz }