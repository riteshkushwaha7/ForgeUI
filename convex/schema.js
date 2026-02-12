import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  workspace: defineTable({
    messages: v.any(),
    fileData: v.optional(v.any()),
  }),
});
