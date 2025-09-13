const AppError = require("../../utils/appError");

class DevelopmentService {
    static async pong(){
        if(process.env.NODE_ENV !== 'development'){
            throw new AppError("You're not a development environment!", 400);
        }

        return "pong";
    }

    static async pong_auth(){
        if(process.env.NODE_ENV !== 'development'){
            throw new AppError("You're not a development environment!", 400);
        }

        return "pong auth";
    }
}

module.exports = DevelopmentService;