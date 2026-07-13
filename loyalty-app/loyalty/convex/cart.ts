import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuth } from "./users";

export const Cart = mutation({
   args: { userId: v.id("users") },
  handler: async (ctx, { userId }) => {
    const existingCart = await ctx.db
      .query("carts")
      .withIndex("by_user", q => q.eq("userId", userId))
      .filter(q => q.eq(q.field("status"), "active"))
      .first();

    if (existingCart) return existingCart._id;

    const newCartId = await ctx.db.insert("carts", {
      userId,
      totalPoints:0,
      status: "active",
      createdAt: Date.now(),
    });

    return newCartId;
  },
})

export const addToCart = mutation({
  args: {
    cartId: v.id("carts"),
    productId: v.id("products"),
    points:v.number(),
    quantity: v.number(),
  },
  handler: async (ctx, { cartId, productId, quantity, points }) => {
    const currentUser = await getAuth(ctx);

   const cart = await ctx.db.get(cartId);
    if (!cart) throw new Error("Cart not found");

    const item = await ctx.db
      .query("cartItems")
      .withIndex("by_cart_product", q =>
        q.eq("cartId", cartId).eq("productId", productId)
      )
      .first();

    const product = await ctx.db.get(productId);
    if(!product) throw new Error("Product not found")

    let totalPointsToAdd = points * quantity;
    const totalPoints = cart?.totalPoints
    
    if (item) {
      const newQty = item.quantity + quantity;
      const prevPoints = item.points * item.quantity;
      const newPoints = points * newQty;
      const diff = newPoints - prevPoints;

      const newtotalPoints = cart.totalPoints+diff;


      if (currentUser.points < newtotalPoints) {
       
      throw new Error("Insufficient points");
      }
      

    if (newQty > product.stock) {
      throw new Error(`Cannot exceed available stock (${product.stock})`);
    }


      await ctx.db.patch(item._id, {
        quantity: newQty,
        points, 
      });
      console.log("updated item")

      
      await ctx.db.patch(cartId, {
        totalPoints: newtotalPoints,
      });


      return { updated: true, itemId: item._id };
    } else {

      
      if (currentUser.points < (totalPoints+totalPointsToAdd)) {

        await ctx.db.patch(cartId,{
          totalPoints:0,
          status:"abandoned"
        })

        
        console.log("did the job");

        if(cart.status !== "abandoned"){
          throw new Error ("Insufficient pointssss")
        }
    } 

      const itemId = await ctx.db.insert("cartItems", {
        cartId,
        productId,
        quantity,
        points,
      });
      
      await ctx.db.patch(cartId, {
        totalPoints: cart.totalPoints + totalPointsToAdd,
      });
      
      return { inserted: true, itemId };
    
    }

  },
});

export const getCartItems = query({
  args: {
    cartId: v.id("carts"),
  },
  handler: async (ctx, { cartId }) => {
    const items = await ctx.db
      .query("cartItems")
      .withIndex("by_cart", q => q.eq("cartId", cartId))
      .collect();

    // Add product info to each item
    const itemsWithProduct = await Promise.all(
      items.map(async item => {
        const product = await ctx.db.get(item.productId);
        return {
          ...item,
          productName: product?.name,
          imageUrl: product?.imageUrl,
          unitPoints: item.points,
        };
      })
    );
     
    return itemsWithProduct;
  },
});

export const getCartID = query({
  args:{},
  handler:async(ctx,args)=>{
   const currentUser = await getAuth(ctx);

     const carts = await ctx.db
      .query("carts")
      .withIndex("by_user", q => q.eq("userId", currentUser._id))
      .filter(q => q.eq(q.field("status"), "active"))
      .first();
     
      const cartID =  carts?._id;

    return cartID;

  }
})

export const getProductsByCartId = query({
  args: {
    cartId: v.id("carts"),
  },
  handler: async (ctx, args) => {
    //getting the cart Info 
     const cart = await ctx.db.get(args.cartId);
    if (!cart) {
      throw new Error("Cart not foundddd");
    }

    // 1. Get cart items by cartId
    const cartItems = await ctx.db
      .query("cartItems")
      .withIndex("by_cart", (q) => q.eq("cartId", args.cartId))
      .collect();

    // 2. Get productIds from the cart items
    const productIds = cartItems.map((item) => item.productId);

    // 3. Fetch product details for each productId
    const products = await Promise.all(
      productIds.map((productId) => ctx.db.get(productId))
    );

    // 4. Combine cart item info with product info
    const combined = cartItems.map((item, index) => {
      return {
        quantity: item.quantity,
        points: item.points,
        product: products[index], // { _id, name, imageUrl, ... }
      };
    });

    return {
      cart: {
        _id: args.cartId,
        userId: cart.userId,
        totalPoints: cart.totalPoints,
        status: cart.status,
        createdAt: cart.createdAt,
      },
      items:combined
    };
  },
});


export const incrementCartItemQuantity = mutation({
  args: {
    cartId: v.id("carts"),
    productId: v.id("products"),
  },
  handler: async (ctx, { cartId, productId }) => {
     const currentUser = await getAuth(ctx);

    const existingItem = await ctx.db
      .query("cartItems")
      .withIndex("by_cart_product", (q) =>
        q.eq("cartId", cartId).eq("productId", productId)
      )
      .first();

    if (!existingItem) {
      throw new Error("Cart item not found");
    }

    const cart = await ctx.db.get(cartId);
    if (!cart) {
      throw new Error("Cart not found");
    }

    const product = await ctx.db.get(productId);
    if (!product) {
      throw new Error("Product not found");
    }

    const newQuantity = existingItem.quantity + 1;

    if (newQuantity > product.stock) {
      throw new Error(`Cannot exceed available stock (${product.stock})`);
    }
    
    
    const totalPoints = cart.totalPoints + (existingItem.points)
    
    if(currentUser.points<totalPoints){
      throw new Error("Insufficient Points")
    }

    await ctx.db.patch(existingItem._id, {
      quantity: newQuantity,
    });

    await ctx.db.patch(cartId,{
      totalPoints: totalPoints
    })
  },
});

export const decrementCartItemQuantity = mutation({
  args: {
    cartId: v.id("carts"),
    productId: v.id("products"),
  },
  handler: async (ctx, { cartId, productId }) => {
    const existingItem = await ctx.db
      .query("cartItems")
      .withIndex("by_cart_product", (q) =>
        q.eq("cartId", cartId).eq("productId", productId)
      )
      .first();


    if (!existingItem) {
      throw new Error("Cart item not found");
    }

    const cart = await ctx.db.get(cartId);
    if (!cart) {
      throw new Error("Cart not found");
    } 

    const newTotalPoints = cart.totalPoints - (existingItem.points)

    if(newTotalPoints<=0){
       await ctx.db.patch(cartId, {
      totalPoints: 0,
      status: "abandoned",
    });
    }
    
    const newQuantity = existingItem.quantity - 1;
    
    if(cart.totalPoints<1){
      await ctx.db.patch(cartId, {
      totalPoints: 0,
      status: "abandoned",
    });
    }
    await ctx.db.patch(existingItem._id, {
      quantity: newQuantity,
    });

     if(newQuantity < 1){
      await ctx.db.delete(existingItem._id);
    }
     
    
    await ctx.db.patch(cartId,{
      totalPoints: newTotalPoints
    })

    
  },
});

export const deleteCartItem = mutation({
  args: {
    cartId: v.id("carts"),
    productId: v.id("products"),
  },
  handler: async (ctx, { cartId, productId }) => {
    const existingItem = await ctx.db
      .query("cartItems")
      .withIndex("by_cart_product", (q) =>
        q.eq("cartId", cartId).eq("productId", productId)
      )
      .first();

    if (!existingItem) throw new Error("Cart item not found");

    const cart = await ctx.db.get(cartId);
    if (!cart) {
      throw new Error("Cart not found");
    } 

    const newTotalPoints = cart.totalPoints - 
      (existingItem.points*existingItem.quantity)

    if(newTotalPoints<1){

        await ctx.db.patch(cartId, {
          totalPoints: 0,
          status: "abandoned",
        })
       
      
    }

    await ctx.db.delete(existingItem._id);

    await ctx.db.patch(cartId,{
      totalPoints:newTotalPoints
    })
  },
});

export const clearCart = mutation({
  args: {
    cartId: v.id("carts"),
  },
  handler: async (ctx, { cartId }) => {
    const cartItems = await ctx.db
    .query("cartItems")
    .withIndex("by_cart", (q) => q.eq("cartId", cartId))
    .collect();
    
    for (const item of cartItems) {
      await ctx.db.delete(item._id);
    }
    
    await ctx.db.patch(cartId, {
      totalPoints: 0,
      status: "abandoned",
    });

    await ctx.db.delete(cartId);

  },
});


export const checkoutCart = mutation({
  args: {
    cartId: v.id("carts"),
  },
  handler: async (ctx, { cartId }) => {
    const currentUser = await getAuth(ctx);
     
    const cart = await ctx.db.get(cartId);
    if (!cart) throw new Error("Cart not found");
    if (cart.status !== "active") throw new Error("Cart is not active");
    
    const cartItems = await ctx.db
      .query("cartItems")
      .withIndex("by_cart", q => q.eq("cartId", cart._id))
      .collect();

    const itemsWithProduct = await Promise.all(
      cartItems.map(async item => {
        const product = await ctx.db.get(item.productId);
        return {
          quantity: item.quantity,
          points: item.points,
          product: product ? {
            _id: product._id,
            name: product.name,
            imageUrl: product.imageUrl,
            description: product.description,
            propoints: product.propoints,
            stock:product.stock,
          } : null,
        };
      })
    );
    

    if (currentUser.points < cart.totalPoints) {
      throw new Error("Insufficient points to checkout");
    }

    for (const item of itemsWithProduct) {
      const { product, quantity } = item;

      if (!product) {
        throw new Error("Product not found during stock update");
      }

      const newStock = product.stock - quantity;

      if (newStock < 0) {
        throw new Error(`Insufficient stock for product: ${product.name}`);
      }

      await ctx.db.patch(product._id, {
        stock: newStock,
      });
      console.log("updated the stock")
    }

    // Deduct points from user
    await ctx.db.patch(currentUser._id, {
      points: currentUser.points - cart.totalPoints,
    });

    // Mark cart as submitted
    await ctx.db.patch(cartId, {
      status: "submitted",
    });

    await ctx.db.insert("orders",{
      userId:currentUser._id,
      cartId:cartId,
      orderedAt: Date.now(),
      pointsSpent: cart.totalPoints,
      status: "pending",
    })

    return itemsWithProduct;
  },
});

export const getPendingOrdersWithCartItems = query({
  args: {},
  handler: async (ctx) => {
    const currentUser = await getAuth(ctx);

    // Step 1: Get all pending orders for the user
    const pendingOrders = await ctx.db
      .query("orders")
      .withIndex("by_user", (q) => q.eq("userId", currentUser._id))
      // .filter((q) => q.eq(q.field("status"), "approved"))
      .collect();

    const results = [];

    for (const order of pendingOrders) {
      // Step 2: Check if related cart exists and is active
      const cart = await ctx.db.get(order.cartId);
      if (!cart || cart.status !== "submitted") continue;

      // Step 3: Get all cart items for this cart
      const cartItems = await ctx.db
        .query("cartItems")
        .withIndex("by_cart", (q) => q.eq("cartId", order.cartId))
        .collect();

      // Step 4: Join product info for each cart item
      const cartItemsWithProduct = await Promise.all(
        cartItems.map(async (item) => {
          const product = await ctx.db.get(item.productId);
          return {
            ...item,
            product, // Includes name, description, imageUrl, etc.
          };
        })
      );

      results.push({
        order,
        cart,
        cartItems: cartItemsWithProduct,
      });

    }

    return results;
  },
});
 

export const insertIntoRedemption=mutation({
  args:{orderId:v.id("orders")},
  handler:async(ctx,args)=>{

    const currentUser = await getAuth(ctx);
    
    const orderInfo = await ctx.db.query("orders").withIndex("by_id", (q) => q.eq("_id", args.orderId))
    .filter((q) => q.eq(q.field("status"), "out for delivery")).collect()

    const cartresult = [];

    for (const order of orderInfo) {
      // Step 2: Check if related cart exists and is active
      const cart = await ctx.db.get(order.cartId);
      if (!cart || cart.status !== "submitted") continue;

      // Step 3: Get all cart items for this cart
      const cartItems = await ctx.db
        .query("cartItems")
        .withIndex("by_cart", (q) => q.eq("cartId", order.cartId))
        .collect();

      // Step 4: Join product info for each cart item
      const cartItemsWithProduct = await Promise.all(
        cartItems.map(async (item) => {
          const product = await ctx.db.get(item.productId);
          return {
            ...item,
            product, // Includes name, description, imageUrl, etc.
          };
        })
      );

      cartresult.push({
        order,
        cart,
        cartItems: cartItemsWithProduct,
      });

    }
  
for (const entry of cartresult) {
  const orderId = entry.order._id;
  const cartId = entry.cart._id;
  const pointsSpent = entry.cartItems.reduce((sum, item) => sum + item.points, 0);

  await ctx.db.insert("redemptions", {
    userId: currentUser._id,
    orderId,
    cartId,
    redeemedAt: Date.now(),
    pointsSpent,
    status: "redeemed"
  })

   await ctx.db.patch(orderId, {
      status: "completed",
    });

    // await ctx.db.delete(orderId);
}

  }
})

export const getFullRedemptionDetails = query({
  args: {},
  handler: async (ctx, args) => {
    const currentUser = await getAuth(ctx);

    // Step 1: Get all redemptions for the user
    const redemptions = await ctx.db
      .query("redemptions")
      .withIndex("by_user", (q) => q.eq("userId", currentUser._id))
      .collect();

    const result = [];

    for (const redemption of redemptions) {
      // Step 2: Get the related order
      const order = await ctx.db.get(redemption.orderId);
      if (!order) continue;

      // Step 3: Get the related cart
      const cart = await ctx.db.get(order.cartId);
      if (!cart) continue;

      // Step 4: Get all cart items
      const cartItems = await ctx.db
        .query("cartItems")
        .withIndex("by_cart", (q) => q.eq("cartId", order.cartId))
        .collect();

      // Step 5: Attach product info to each item
      const enrichedItems = await Promise.all(
        cartItems.map(async (item) => {
          const product = await ctx.db.get(item.productId);
          return {
            ...item,
            product,
          };
        })
      );

      // Step 6: Push full structure to result
      result.push({
        redemption,
        order,
        cart,
        cartItems: enrichedItems,
      });
    }

    return result;
  },
});
