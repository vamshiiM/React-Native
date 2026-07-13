import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { getAuth } from "./users";


// authorizing the user
export const generateUploadUrl = mutation(
     async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if(!identity) throw new Error("Unauthorized user authorize yourself dumbass and big dumbass");
    console.log("authorized successfully   identity:",identity);
    return await ctx.storage.generateUploadUrl();
});


export const updatePoints = mutation( {
  args:{
       qrId: v.string(),
       points:v.number()
  },
  handler : async(ctx,args)=>{
   const currentUser = await getAuth(ctx);
   
   const qrCode = await ctx.db
   .query("QrCode")
   .withIndex("by_qrId", q => q.eq("qrId", args.qrId))
   .first();
   
    if (!qrCode)  throw new Error("Invalid QrCode");
    console.log("Qrcode found")

    if (!qrCode.isActive) throw new Error("Qr is not active")
    console.log("Qrcode active");
   

    const existingScan = await ctx.db
      .query("scans")
      .withIndex("by_user_qr", q => q.eq("userId", currentUser._id).eq("qrId", qrCode._id))
      .first();

    if (existingScan) throw new Error("qrcode already used")


    await ctx.db.insert("scans", {
      userId: currentUser._id,
      qrId: qrCode._id,
      scannedAt: Date.now(),
      pointsEarned: qrCode.points,
    });
    

    await ctx.db.patch(currentUser._id,{
      points:currentUser.points+ args.points
    })
    console.log("users points updated");

    await ctx.db.patch(qrCode._id,{
      isActive:false,
    })
   console.log("updated the qr code successfully")

   return {qrCode , existingScan}
  },
})


