import e from "express";
const router = e.Router()
import { Proprietario } from "../models/proprietario.js";

router.get("/", async(req, res) => {
    const allProps = await Proprietario.findAll()
    return res.status(200).json(allProps)
})

router.post("/", async (req, res) => {
    const { nome, cpf } = req.body;
    const newProp = await Proprietario.create({nome, cpf})
    res.status(201).json({message: "user created with success"})
})
router.get("/:id", async (req, res) => {
    const proprietario = Proprietario.findByPk(req.params.id)
    res.status(200).json(proprietario)
})
router.delete("/:id", async (req, res) => {
    await Proprietario.destroy({
        where: {
            id_proprietario: req.params.id
        }
    })
    return res.status(200).json({message: "deleted with success"})
})

router.put("/:id", async (req, res) => {
    const {nome, cpf} = req.body;

    await Proprietario.update({ nome, cpf }, {
        where: { id_proprietario: req.params.id }
    })

    return res.status(200).json({message: "updated with success"})
})


export { router }