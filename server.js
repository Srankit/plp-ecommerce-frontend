import dotenv from 'dotenv';
dotenv.config(); 

import app from './src/app.js';
import dbConnect from './src/db/dbConnection.js';

const PORT = process.env.PORT || 3000;


dbConnect()
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server running on http://localhost:${PORT} `);

    })
})
.catch((error)=>{
    console.error('Server failed to start ', error.message);
})

