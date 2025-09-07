import clientPromise from "@/lib/mongodb"

export async function POST(request){
    const body = await request.json()

    const client = await clientPromise
    const db = client.db("linkfree")
    const collection = db.collection("links")

    //if handle is already taken you can not create the linkfree

    

    const doc= await collection.findOne({handle : body.handle})
    if(doc){
         return Response.json({success:false, message: `Linkfree not Added. Handle already taken -_-`, result:null, error:true})
    }
         

    const result = await collection.insertOne(body)
    return Response.json({success:true, message: `Linkfree Added >w<`, result:result, error:false})
    

    console.log(body)
   
}