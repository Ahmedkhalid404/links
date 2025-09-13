const UserService = require("./user.service");
const HttpStatus = require('../../utils/httpStatusCode');
const AppSuccess = require("../../utils/appSuccess");

class UserController {
    static async register(req, res, next) {
        try {
            const { username, password } = req.body;
            const user = await UserService.register(username, password);
            next(new AppSuccess("User registered", HttpStatus.CREATED, user));
        } catch (err) {
            next(err);
        }
    }

    static async login(req, res, next) {
        try {
            const { username, password } = req.body;
            const { token, user } = await UserService.login(username, password);

            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });

            next(new AppSuccess("Login successful", HttpStatus.OK, user));
        } catch (err) {
            next(err);
        }
    }
}

module.exports = UserController;
