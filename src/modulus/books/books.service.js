import { db } from "../../DB/connection.js";



export async function insertdata(bodydata) {
    const result = await db.collection("books").insertOne(bodydata)
    return result
}

export async function updatetdata() {
    const result = await db.collection("books").updateOne({ title: "future" }, { $set: { year: 2022 } })
    return result
}

export async function findbook(bodydata) {
    const result = await db.collection("books").findOne({ title: bodydata.title })
    if (!result) { throw new Error("no book found") }
    return result

}

export async function insermannytdata(bodydata) {
    if (bodydata.length < 3) {
        throw new Error("must more than 3 records")
    }

    const result = await db.collection("books").insertMany(bodydata)
    return result
}





export async function findbookbetween() {
    const result = await db.collection("books").find({ year: { $gte: 1990, $lte: 2010 } }).toArray()

    if (result === 0) { throw new Error("no book found") }
    return result

}






export async function findmanybooks(bodydata) {
    const result = await db.collection("books").find({ genres: { $regex: bodydata.genres } }).toArray()
    if (!result) { throw new Error("no book found") }
    return result

}


export async function findwithskip() {
    const result = await db.collection("books").find({}, { skip: 2, limit: 3, sort: { year: -1 } }).toArray()
    if (!result) { throw new Error("no book found") }
    return result

}


export async function findintegeryear() {
    const result = await db.collection("books").find(({
        year: { $type: "int" }
    })).toArray()
    if (!result) { throw new Error("no book found") }
    return result

}


export async function findbyfield() {
    const result = await db.collection("books").find({ genres: { $nin: ["horror", "fantasy"] } }).toArray()
    if (result.length == 0) { throw new Error("no book found") }
    return result

}

export async function deletebooks(bodydata) {
    const year = parseInt(bodydata.year)
    const result = await db.collection("books").deleteMany({ year: { $lt: year } })
    return result


}
export async function firstaggregate() {
    const result = await db.collection("books").aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }]).toArray()
    if (result.length == 0) { throw new Error("no book found") }
    return result

}

export async function secondaggregate() {
    const result = await db.collection("books").aggregate([{ $match: { year: { $gt: 2000 } } }, { $project: { title: 1, year: 1, author: 1, _id: 0 } }]).toArray()
    if (result.length == 0) { throw new Error("no book found") }
    return result

}

export async function thirdaggregate() {
    const result = await db.collection("books").aggregate([{ $unwind: { path: "$genres" } }]).toArray()
    if (result.length == 0) { throw new Error("no book found") }
    return result

}

export async function forthaggregate() {
    const result = await db.collection("log").aggregate([ {
            $addFields: {
                book_id: { $toObjectId: "$book_id" }
            }
    },
        {
            $lookup:
            {
                from: "books",
                localField: "book_id",
                foreignField: "_id",
                as: "bookdetails"
            }
        }
    ]).toArray()
    if (result.length == 0) { throw new Error("no book found") }
    return result

}




