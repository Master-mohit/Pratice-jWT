const express = require('express');
const app = express();
const UserRouter = require('../Router/UserRouter');

app.use(express.json());


app.get('/', (req, res) => {
    console.log('Request received');
    res.send('Hello World');
})

app.use('/api' , UserRouter);


app.listen(3000, ()=> {
    console.log('Server is running on port 3000');
})

