const AppSuccess = require("../../utils/appSuccess");
const DeveloperService = require('./development.service');
const HttpStatusCode = require("../../utils/httpStatusCode");

class DeveloperController {
    static async pong(req, res, next){
        try{
            let result = await DeveloperService.pong();
            next(new AppSuccess(result, HttpStatusCode.OK ,null));
        } catch(err){
            next(err);
        }
    }

    static async pong_auth(req, res, next){
        try{
            let result = await DeveloperService.pong_auth();
            next(new AppSuccess(result, HttpStatusCode.OK ,null));
        } catch(err){
            next(err);
        }
    }
}

module.exports = DeveloperController;