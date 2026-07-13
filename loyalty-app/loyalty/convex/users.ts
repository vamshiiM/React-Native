import { v } from 'convex/values';
import { mutation, MutationCtx, query, QueryCtx } from './_generated/server';

export const createUser = mutation({
    args:{
       username: v.string(),
       fullname:v.string(),
       email:v.string(),
       profile_pic:v.string(),
       clerkId:v.string(),
    },
    handler: async(ctx, args) => {
      
       const existingUser = await ctx.db.query("users")
        .withIndex("by_clerkId",(q)=>q.eq("clerkId",args.clerkId))
        .first()

        if(existingUser)return;


        await ctx.db.insert("users",{
        username: args.username,
        fullname:args.fullname,
        email:args.email,
        profile_pic:args.profile_pic,
        clerkId:args.clerkId,
        points:0,
        order_history:0
        })
    }
});

export const getUserInfo = query({
  args: {},
  handler: async (ctx) => {
    const currentUser = await getAuth(ctx);
     return { ...currentUser };
},
});


export async function getAuth(ctx:QueryCtx | MutationCtx){
    const identity = await ctx.auth.getUserIdentity();
    if(!identity) throw Error("Unauthorized user authorize your dumbass 2");
    console.log("authorized successfully   identity:",identity);
    

    const currentUser = await ctx.db.query("users").withIndex(
        "by_clerkId",(q)=> q.eq("clerkId",identity.subject)
    ).first()

    if(!currentUser)throw new Error("User Not found! you are missing")

    return currentUser ;  
}