import mongoose from "mongoose";


const ClientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true},
    address: {
        name: String,
        street: String,
        city: String,
        state: String,
        zip: String,
        country: String,
    }
}, { timestamps: true });


const Client = mongoose.model("Client", ClientSchema);
export default Client;