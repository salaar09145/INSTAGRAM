require('dotenv').config()
const app = require('./src/app');
const ConnectMongo = require('./src/db/db')



ConnectMongo()




app.listen(3000,"0.0.0.0",()=>{
    console.log('Server  Running on port 3000')
})