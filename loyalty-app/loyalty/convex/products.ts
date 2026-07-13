import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuth } from "./users";


// export const generateUploadUrl = mutation(
//      async (ctx) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if(!identity) throw new Error("Unauthorized user authorize you dumbass and big dumbass");
//     console.log("authorized successfully   identity:",identity);
//     return await ctx.storage.generateUploadUrl();
// });

export const getProducts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("products").collect();
  },
});


export const buyproducts = mutation({
  args:{
    cartId:v.id("carts"),
    points:v.number(),
  },
   handler : async(ctx,args)=>{
   const currentUser = await getAuth(ctx);

   if (currentUser.points < args.points) {
     console.log(`Insufficient points. user points:${currentUser.points} product-points:${args.points}`)
      throw new Error("Insufficient points");
    }
   const orderedAt = Date.now();


  const RedeemId= await ctx.db.insert("orders",{
      userId: currentUser._id,
      cartId: args.cartId,
      orderedAt,
      pointsSpent: args.points,
      status: "pending",
  })
 console.log(`ordered the selected item`)


   await ctx.db.patch(currentUser._id,{
    points:currentUser.points-args.points
   })
   console.log("updated the users points")
  
    return RedeemId
  },
})


// export const  getRedeems = query({
//   args: {},
//   handler: async (ctx) => {

//     const currentUser = await getAuth(ctx);
//     //fetching the data from redemptions table 
//     const redeems = await ctx.db.query("redemptions").filter((q) => q.eq(q.field("userId"), currentUser._id)).collect();

//      const sortedRedeems = redeems.sort(
//       (a, b) => b._creationTime - a._creationTime
//     );

   
//      const withProductInfo = await Promise.all(
//       sortedRedeems.map(async (redeem) => {
//         const product = await ctx.db.get(redeem.productId);
//         return {
//           ...redeem,
//           productImage: product?.imageUrl,
//           productName: product?.name,
//           productpoints:product?.propoints!,
//         };
//       })
//     );

//     return withProductInfo;

//   },
// });

// export const  getOrders = query({
//   args: {},
//   handler: async (ctx) => {

//     const currentUser = await getAuth(ctx);
//     //fetching the data from redemptions table 
//     const redeems = await ctx.db.query("orders").filter((q) => q.eq(q.field("userId"), currentUser._id)).collect();


//       const sortedOrders = redeems.sort(
//       (a, b) => b._creationTime - a._creationTime
//     );

//     // redeeming the product's data from the product table and showing it in the front with redemptions data
//      const withProductInfo = await Promise.all(
//       sortedOrders.map(async (redeem) => {
//         const product = await ctx.db.get(redeem.productId);
//         return {
//           ...redeem,
//           productImage: product?.imageUrl,
//           productName: product?.name,
//           productpoints:product?.propoints!,
//         };
//       })
//     );

//     return withProductInfo;

//   },
// });