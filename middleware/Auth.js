const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {

    const token = req.headers.authorization;

     if(!token){
        res.status(401).json({
            message: "No token provided"
        })
    }

         const decoded = jwt.verify(token, "scretkey")
         req.user = decoded;
          next();
          
         res.json({
             message: "Profile accessed successfully",
             user: req.user
         })
}

module.exports = auth;