const mongoose = require("mongoose");


async function ConnectMongo() {
  await mongoose.connect(process.env.MONGODB);

  console.log("Coneected to the Database");
}

module.exports = ConnectMongo;
