const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const auth = require('../middleware/Auth');

router.post('/Login',  (req, res) => {
    const { email, password } = req.body;
    
    if(email === "mohit1@gmail.com" && password === "123"){

        const token = jwt.sign(
            {
                email: email
            },
            "scretkey",
            {
                expiresIn: "1h"
            }
        )
           res.json({
            email: email,
            token: token
           })
    }


    res.status(401).json({
        message: "Invalid email or password"
    })
})

router.post('/profile',auth, (req,res) => {
    res.json({
    message: "Profile accessed successfully",
    user: req.user
    })

   
})








module.exports = router;