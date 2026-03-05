const mongoose = require('mongoose');

async function test() {
    try {
        await mongoose.connect('mongodb+srv://ojasvinu3703_db_user:s1tdwQaIUnS2uNoV@cluster0.t2k9bih.mongodb.net/print-platform?retryWrites=true&w=majority&appName=Cluster0');
        console.log("Connected successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Connection failed:", error.message);
        if (error.reason) {
            console.error("Reason:", error.reason.message);
        }
        process.exit(1);
    }
}

test();
