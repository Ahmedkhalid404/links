function errorHandler(err, req, res, next) {
    let message = err.message || "Something went wrong";
    let status = err.statusCode || 500;
    let details = err.details;
    let stack = process.env.NODE_ENV === 'development' ? err.stack : undefined;
    res.status(status).json({
        data: {},
        message,
        stack,
        details
    });
}

function notFound(req, res, next) {
    res.status(404).json({
        message: "No matching route found",
        data : {}
    });
}

module.exports = { errorHandler, notFound };