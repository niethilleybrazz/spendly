const User = require("../models/User")
const xlsx = require('xlsx')
const Expense = require("../models/Expense")

exports.addExpense = async (req, res, next) => {
    const userId = req.user.id

    try{
        const {icon, category, amount, date} = req.body

        // Validacao para campos em branco
        if (!amount || !category || !date) {
            return res.status(400).json({message: "Preencha todos os campos obrigatórios."})
        }    

        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date)
        })
        await newExpense.save()
        res.status(200).json(newExpense)

    } catch(error){
        res.status(500).json({message: "Erro interno no servidor."})
    }
}

exports.getAllExpense = async (req, res, next) => {
    const userId = req.user.id

    try{
        const expense = await Expense.find({userId}).sort({date: -1})
        res.json(expense)
    } catch(error){
        res.status(500).json({message: "Erro interno no servidor."})
    }

}

exports.deleteExpense= async (req, res, next) => {
    try{
        await Expense.findByIdAndDelete(req.params.id)
        res.json({message: "Despesa excluída com sucesso."})
    } catch(error) {
        res.status(500).json({message: "Erro interno no servidor."})
    }
}

exports.downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id
    try {
        const expenses = await Expense.find({ userId }).sort({ date: -1 })

        if (expenses.length === 0) {
            return res.status(404).json({ message: "Nenhuma despesa encontrada para exportar." })
        }

        const data = expenses.map(item => ({
            Categoria: item.category,
            Valor: item.amount,
            Data: new Date(item.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })
        }))

        const wb = xlsx.utils.book_new()
        const ws = xlsx.utils.json_to_sheet(data)
        xlsx.utils.book_append_sheet(wb, ws, "Despesas")

        const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" })

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        )
        res.setHeader("Content-Disposition", 'attachment; filename="despesas.xlsx"')
        res.send(buffer)
    } catch (error) {
        console.error("Erro ao gerar Excel de despesas:", error)
        res.status(500).json({ message: "Erro interno no servidor." })
    }
}