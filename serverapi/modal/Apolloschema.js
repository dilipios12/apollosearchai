const mongoose = require("mongoose");
const moment = require("moment-timezone");
 
const ApolloSchema = new mongoose.Schema({
    Name: {
        type: String,
    },
    Title:{
        type: String,
    },
    Company: {
        type: String,
    },
   
    insert_time: {
        type: String,
        default: () =>
            moment().tz("America/New_York").format("YYYY-MM-DD HH:mm:ss"),
    },
});
 
const UploadAds = mongoose.model(
    "apollo_schema", ApolloSchema
);
module.exports = UploadAds;

