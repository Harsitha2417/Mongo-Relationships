const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
    .then(() => console.log("Connenction Successful"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const orderSchema = new Schema ({
    item :String,
    price :Number,
});


const addOrders = async () => {
    let res = await Order.insertMany([
        {item : "Samosa" , price : 50},
        {item : "Chips",price : 10},
        {item :"Chocolate", price : 40}
    ]
   );
   console.log(res);
};

// addOrders();

const customerSchema = new Schema ({
    name : String,
    orders : [
        {
            type : Schema.Types.ObjectId,
            ref : "Order"
        }
    ]
});

// customerSchema.pre("findOneAndDelete",async() => {
//     console.log("PRE Middleware");
// });

customerSchema.post("findOneAndDelete",async(customer) => {
    // console.log(customer);
    if(customer.orders.length) {
       let res = await Order.deleteMany({ _id : { $in : customer.orders}});
        console.log(res);
    }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer" , customerSchema);

const addcustomer = async () => {
    let cust1 = new Customer({
        name : "Rahul Kumar",
    });

    let order1 = await Order.findOne({item : "Chips"});
    let order2 = await Order.findOne({item : "Samosa"});
    
    cust1.orders.push(order1);
    cust1.orders.push(order2);

    let result = await cust1.save();
    console.log(result);
};
//addcustomer();

const findCustomer = async() => {
    let result = await Customer.findOne({name:"Rahul Kumar"}).populate("orders");
    console.log(result);
};
//findCustomer();

const addCust = async() => {
    let newCust = new Customer ({
        name : "Arjith",
    });

    let newOrder = new Order({
        item : "Burger",
        price : 200
    });

    newCust.orders.push(newOrder);

    await newOrder.save();
    await newCust.save();

    console.log("Added new customer");
}

//addCust();

const delCust = async() => {
    let data = await Customer.findByIdAndDelete('6b1bcc9a4ab0efcdf1312443');
    console.log(data); 
}
 delCust();