const errorMiddleware = (err, req, res, next) => {

    const error = err.status || 500;
    const message = err.message || 'Internal Server Error';

    res.status(error).json({ message });
}

module.exports = errorMiddleware;