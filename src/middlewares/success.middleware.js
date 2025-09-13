function successHandler(result, req, res, next) {
    if (result instanceof Error) {
        return next(result);
    }

    const statusCode = result?.statusCode || 200;
    const message = result?.message || "Success";
    const data = result?.data || {};

    res.status(statusCode).json({
        message,
        data
    });

}

module.exports = successHandler;