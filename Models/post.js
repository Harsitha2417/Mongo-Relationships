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
    email : String
});

const postSchema = new Schema({
    content : String,
    likes : Number,
    user : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }
});

const User = mongoose.model("User",userSchema);
const Post = mongoose.model("Post",postSchema);

// const addData = async() => {
//     // let user1 = new User({
//     //     username : "rahulkumar",
//     //     email : "rahul@gamil.com",
//     // });

//     let user1 = await User.findOne({username : "rahulkumar"});
//     let post2 = new Post({
//         content : "Bye bye",
//         likes : 25,
//     });

//      post2.user = user1;

//     //post1.user.push(user1); This is not used because post.user is not an array 
//     // it just stores type

//     // await user1.save();
//     await post2.save();
// }

// addData();

const getData = async() => {
    let res = await Post.find({}).populate("user");
    console.log(res);
};
getData();

 //let res = await Post.find({}).populate("user","username");
 //This is used for precisely to print only username