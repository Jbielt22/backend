const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            status: 'error',
            message: 'unauthorized'
        });
    }

    next();
};

module.exports = auth;