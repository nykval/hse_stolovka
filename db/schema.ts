import {
  sqliteTable,
  integer,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
export const orders = sqliteTable(
  "orders",
  {
    number: integer("number").primaryKey({ autoIncrement: true }),
    owner: text("owner").notNull(),
    requestId: text("request_id").notNull(),
    campusId: text("campus_id").notNull().default("myasn20"),
    date: text("menu_date").notNull(),
    slot: text("pickup_slot").notNull(),
    lines: text("lines").notNull(),
    total: integer("total").notNull(),
    status: text("status").notNull().default("received"),
  },
  (t) => [uniqueIndex("owner_request").on(t.owner, t.requestId)],
);
