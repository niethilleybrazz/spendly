const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const UserSchema = new mongoose.Schema({
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    profileImageUrl: { type: String, default: null }
}, { timestamps: true })

UserSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password
        delete ret.__v
        return ret
    },
})

// Gera o hash da senha antes de salvar
UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 12)
})

// Compara a senha informada com o hash salvo
UserSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password)
}

module.exports = mongoose.model("User", UserSchema)