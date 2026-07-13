import { httpRouter } from "convex/server";
import { Webhook } from "svix";
import { api } from "./_generated/api";
import { httpAction } from "./_generated/server";
 
// this page is for verifyingg the user if the request is sent from the clerk only rather than a malicious person, hence for this svix is used 

const http = httpRouter();

http.route({
    path:"/clerk_user_webhook",
    method:"POST",
    handler:httpAction(async(ctx,req)=>{
   const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
   if(!webhookSecret){
    throw new Error("Missing CLERK_WEBHOOK_SECRET in environment variables");
}

// checking the headers
const svix_id = req.headers.get("svix-id");
const svix_timestamp = req.headers.get("svix-timestamp");
const svix_signature = req.headers.get("svix-signature");


if(!svix_id|| !svix_signature || !svix_timestamp){
    return new Response("Headers are missing you dumb",{status: 400,});
}


const payload = await req.json();
const body = JSON.stringify(payload);
const webhook = new Webhook(webhookSecret);

let event:any;

try{
    console.log("Webhook handler triggered");
    
    event= webhook.verify(body,{
        "svix-id":svix_id,
        "svix-timestamp":svix_timestamp,
        "svix-signature":svix_signature,
    })as any;
    
    // console.log("Verified event:", event);




}catch(error){
    console.log(svix_signature,svix_id,svix_timestamp);
    console.error("WebHook verification failed:", error);
    return new Response("Webhook verification failed", { status: 400 });
}

   const eventType = event.type;

   if(eventType === "user.created"){
    const {id,email_addresses,first_name,last_name,image_url} = event.data;

    const email = email_addresses[0].email_address;
    const name = `${first_name||""} ${last_name||""}`.trim();

   try{
    await ctx.runMutation(api.users.createUser,{
        email,
        fullname:name,
        profile_pic:image_url,
        clerkId:id,
        username:email.split("@")[0],
    });
    
   }catch(error){
    console.error("Error creating user:", error);
    return new Response("Error creating user", { status: 500 });
   }
   }

return new Response("Webhook processed successfully", { status: 200 });


    })
})

export default http;