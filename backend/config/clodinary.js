import {v2 as clodinary } from "cloudinary"

const connectClodinary = async () => {
  clodinary.config({
      cloud_name: process.env.CLODINARY_NAME,
      api_key:process.env.CLODINARY_API_KEY,
      api_secret: process.env.CLODINARY_SECRET_KEY 
  })
  

}

export default connectClodinary