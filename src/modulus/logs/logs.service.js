import { db } from "../../DB/connection.js";




export async function inserdata(bodydata) {
    const result=await db.collection("log").insertOne(bodydata)
    return result
}