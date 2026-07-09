const express = require('express');
const cors = require('cors');
const app = express();

require('dotenv').config();
const main = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

app.use(cors());
app.use(express.json());

app.use("/api", studentRoutes);


// CONNECT MONGODB
main()
.then(async ()=>{
    app.listen(process.env.PORT,()=>{
        console.log("Server listening at port number :"+process.env.PORT);
    })
})
.catch(err => console.log("Error Occured: "+err));