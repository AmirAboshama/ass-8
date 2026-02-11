import { db } from "../../DB/connection.js"
import usercollection from "../../DB/models/user.model.js"


// export async function signup(bodydata) {
//     const {email}=bodydata
//     const checkmail=await usercollection.findOne({email})
//     if(checkmail){
//         throw new Error("email already exists")
//     }

//     const result=await usercollection.insertOne(bodydata)
// return result
// }


export async function createbookcollection() {

    const result = await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        description: "is required",
                        minLength: 1
                    },

                }
            }
        }
    })
    return result
}


export async function createAuthorcollection(bodydata) {
    const result = await db.collection("autors").insertOne(bodydata)
    return result
}


export async function createlogscollection() {
    const result = await db.createCollection("log", { capped: true, size: 1024 * 1024 })
    return result
}


export async function createindex() {
    const result = await db.collection("books").createIndex({ title: 1 })
    return result
}