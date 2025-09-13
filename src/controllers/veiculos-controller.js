import e from "express"
import { Veiculo } from "../models/veiculo.js"
import { where } from "sequelize"


const router = e.Router()

router.get("/", async(req, res) =>{
    const veiculos = await Veiculo.findAll()
    res.status(200).json(veiculos)
})

router.post("/", async (req, res) => {
    const { placa, ano, mensalidade, fk_proprietario } = req.body

    const newVeicule = await Veiculo.create({placa, ano, mensalidade, fk_proprietario})
    return res.status(201).send({message: "car created"})
})

router.get("/:id", async(req, res) => {
    const veiculo = await Veiculo.findByPk(req.params.id);
    return res.status(200).json(veiculo);
})

router.delete("/:id", async(req, res) => {
    await Veiculo.destroy({
        where: {id_veiculo: req.params.id}
    })

    return res.status(200)
})


router.put("/:id", async(req, res) => {
    const {placa, ano, mensalidade, fk_proprietario} = req.body

    await Veiculo.update({placa, ano, mensalidade, fk_proprietario}, {
        where: {veiculo_id: req.params.id}
    })
    res.status(200).json({ message: "Veicle updated with sucess" })
})


export { router }