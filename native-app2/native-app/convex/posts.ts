import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuth } from "./users";

//authorizing the user

export const generateUploadUrl = mutation(
     async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if(!identity) throw new Error("Unauthorized user authorize your dumbass and big dumbass");
    console.log("authorized successfully   identity:",identity);
    return await ctx.storage.generateUploadUrl();
  
});


export const createPost = mutation( {
  args:{
       caption: v.optional(v.string()),
       storageId: v.id("_storage"),
  },
  handler : async(ctx,args)=>{
   const currentUser = await getAuth(ctx);
        
  // creating Post and uploading post 

  const imageUrl = await ctx.storage.getUrl(args.storageId);
  if(!imageUrl)throw new Error("Image not found"); 

  const PostId= await ctx.db.insert("posts",{
     userId:currentUser._id,
     imageUrl,
     storageId: args.storageId,
     caption:args.caption,
     likes:0,
     comments:0
  })
   ///incrementing users posts
   await ctx.db.patch(currentUser._id,{
    posts:currentUser.posts+1
   })
    return PostId
  },
})

// this is to show the feed in the index page
export const getfeedpost = query({
 
  handler: async(ctx)=>{
    const currentUser = await getAuth(ctx); // this is using the resuable component created in the users.ts

    // getting all the posts 
    const posts = await ctx.db.query("posts").order("desc").collect();

    if(posts.length === 0)return [];
  
  // as the above posts doesnt show the updated values therefore 

  const postsWithInfo = await Promise.all(
    posts.map(async(post)=>{
      // this will give me the userID which ig will be the image and name of the user
      const postAuthor = (await ctx.db.get(post.userId))!;
   
      // this is too check if the following post is already liked or not if it is then it will show it is liked
      const Like = await ctx.db.query("likes").withIndex(
        "by_user_and_post",
        (q) => q.eq("userId",currentUser._id).eq("postId",post._id)).first();
       
       const bookMark = await ctx.db.query("bookmarks").withIndex(
        "by_user_and_post",
        (q) => q.eq("userId",currentUser._id).eq("postId",post._id)).first();
   
        // this is returning the object 
       // ...post : takes everything from the posts 
       // (isLiked : Like): like is a object so to convert it into the boolean add !! 
        return {
          ...post,
          author:{
            _id:postAuthor?._id,
            username: postAuthor?.username,
            image:postAuthor?.image
          },
          isLiked: !!Like,
          isBookmarked: !!bookMark
        }

    })
  )

    return postsWithInfo;
  }

})

// handling the liking and disliking

export const toggleLike = mutation({
  args:{postId: v.id("posts")},
  handler: async(ctx,args)=>{
    const currentUser = await getAuth(ctx);

    const existing = await ctx.db
    .query("likes")
    .withIndex("by_user_and_post",(q)=>q.eq("userId",currentUser._id).eq("postId",args.postId)).first();

    const post =  await ctx.db.get(args.postId);
    if(!post) throw new Error("Post not found");


    if(existing){
      //remove Like
      await ctx.db.delete(existing._id);
      await ctx.db.patch(args.postId,{likes: post.likes-1});
      return false;
    }
    else{
      //add like
      await ctx.db.insert("likes",{
        userId:currentUser._id,
        postId:args.postId,
      });
      await ctx.db.patch(args.postId,{likes:post.likes+1});

      // if not my post just send me the notification
      
      if(currentUser._id !== post.userId){
        await ctx.db.insert("notifications",{
          recieverId:post.userId,
          senderId: currentUser._id,
          type:"like",
          postId: args.postId,
        });
      }
      return true; // likes
    }
  }
})
