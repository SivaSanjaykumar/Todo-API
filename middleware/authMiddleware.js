const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");

        if (!authHeader) {
            res.status(404).json({
                message: "No Token Provided"
            });
        }
        const token = authHeader.startsWith("Bearer")
            ? authHeader.split(" ")[1] : authHeader

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized, invalid token format"
            });
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.user = decoded;

        next()



    } catch (error) {
        res.status(404).json({
            message:"Not Authorized Token Provided"
        })

    }

}
module.exports = authMiddleware