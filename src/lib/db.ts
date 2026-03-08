// in nextjs db reqest sends to different edge after fetching info from it connection to that ends and when we send new request connection is built  to new edge so its a problem in big applications so we use cache which store current connection and sends it back when we need it again
import { connect } from "mongoose"

const mongo_Url=process.env.MONGODB_URL
if(!mongo_Url){
    console.log("mongodb url not found")
}
let cache=global.mongoose
if(!cache){
   cache= global.mongoose={conn:null,promise:null}
}

const connectDb=async ()=>{
if(cache.conn){
    return cache.conn
}
if(!cache.promise){
    cache.promise=connect(mongo_Url!).then((c)=>c.connection)
}

try {
    cache.conn=await cache.promise
} catch (error) {
    console.log(error)
}

return cache.conn
}

export default connectDb