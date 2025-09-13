const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../../config/db");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../../config/env");
const AppError = require("../../utils/AppError");

class UserService {
    static async register(username, password) {
        const existing = await prisma.user.findUnique({ where: { username } });

        if (existing) {
            throw new AppError("Username already exists", 400);
        }

        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: { username, password: hashed, role: "USER"},
        });

        return { id: user.id, username : user.username, role : user.role};
    }

    static async login(username, password) {
        const user = await prisma.user.findUnique({ where: { username } });
        if (!user) throw new AppError("Invalid credentials", 400);

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) throw new AppError("Invalid credentials", 400);

        const token = jwt.sign({ id: user.id, username: user.username, role : user.role }, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN,
        });

        return { token, user: { id: user.id, username: user.username, role : user.role } };
    }
}

module.exports = UserService;
