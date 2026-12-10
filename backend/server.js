require("dotenv").config()
const express = require("express")
const cors = require("cors")
const path = require("path")
const connectDB = require("./config/db")
const authRoutes = require("./routes/authRoutes")
const incomeRoutes = require("./routes/incomeRoutes")
const expenseRoutes = require("./routes/expenseRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes")

const app = express()

connectDB()

app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
)
app.use(express.json())

// API
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/income", incomeRoutes)
app.use("/api/v1/expense", expenseRoutes)
app.use("/api/v1/dashboard", dashboardRoutes)

// uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// frontend (build do Vite)
const distPath = path.join(__dirname, "../frontend/spendly/dist")
app.use(express.static(distPath))

// por último: qualquer outra rota devolve o index.html (React Router)
app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"))
})

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)

    // JSON malformado no body (erro do express.json)
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "JSON inválido na requisição." })
    }

    console.error(err) // log completo só no servidor
    res.status(500).json({ message: "Erro interno no servidor." })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))