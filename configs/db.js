const { default: mongoose } = require("mongoose")

const db = async()=>{
    try {
        await mongoose.connect('mongodb+srv://dhavalleelawala:12345@cluster0.sd31wdx.mongodb.net/Passport');
        console.log("database connected.");
        
    } catch (error) {
        console.log(error.message);        
    }
}

module.exports = db;