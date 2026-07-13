// this is used for schema defining
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    username: v.string(),
    fullname: v.string(),
    email: v.string(),
    profile_pic: v.string(),
    points: v.number(),
    order_history: v.number(),
    clerkId: v.string(),
  }).index("by_clerkId", ["clerkId"]),

  QrCode: defineTable({
    qrId: v.string(),
    points: v.number(),
    duration: v.number(),
    isActive: v.boolean(),
    createdAt: v.number(),
  }).index("by_qrId", ["qrId"]),

  scans: defineTable({
    userId: v.id("users"),
    qrId: v.id("QrCode"),
    scannedAt: v.number(),
    pointsEarned: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_qrId", ["qrId"])
    .index("by_user_qr", ["userId", "qrId"]),

  products: defineTable({
    productId: v.string(),
    name: v.string(),
    description: v.string(),
    imageUrl: v.string(),
    stock: v.number(),
    propoints: v.number(),
  }).index("by_productId", ["productId"]),

  redemptions: defineTable({
    userId: v.id("users"),
    cartId: v.id("carts"),
    orderId: v.id("orders"),
    redeemedAt: v.number(),
    pointsSpent: v.number(),
    status: v.union(v.literal("redeemed")),
  })
    .index("by_user", ["userId"])
    .index("by_order", ["orderId"])
    .index("by_user_orderId", ["userId", "orderId"]),

  carts: defineTable({
    userId: v.id("users"),
    totalPoints: v.number(),
    status: v.union(
      v.literal("active"),
      v.literal("submitted"),
      v.literal("abandoned"),
    ),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  cartItems: defineTable({
    cartId: v.id("carts"),
    productId: v.id("products"),
    quantity: v.number(),
    points: v.number(),
  })
    .index("by_cart", ["cartId"])
    .index("by_cart_product", ["cartId", "productId"]),

  orders: defineTable({
    userId: v.id("users"),
    cartId: v.id("carts"),
    orderedAt: v.number(),
    pointsSpent: v.number(),
    status: v.union(
      v.literal("pending"),
      v.literal("out for delivery"),
      v.literal("approved"),
      v.literal("completed"),
      v.literal("cancelled"),
    ),
  })
    .index("by_user", ["userId"])
    .index("by_user_cartId", ["cartId", "userId"]),
});
