const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
    .then(() => console.log("Connenction Successful"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const userSchema = new Schema({
    username : String,
    addresses : [
        {
            _id : false,//To not create id for each address individually
            location : String,
            city : String,
        },
    ],
});

const User = mongoose.model("User",userSchema);

const addUsers = async() => {
    let user1 = new User({
        username : "Swathi",
        addresses : [{
            location : "221A Baker Street",
            city : "London",
        },
    ],
    });

    user1.addresses.push({location:"P13 WalkStreet", city : "London"});
    let result = await user1.save();
    console.log(result);
};

addUsers();
