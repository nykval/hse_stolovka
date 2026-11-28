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
    pickupCode: text("pickup_code"),
    pickupCell: integer("pickup_cell"),
    createdAt: integer("created_at").notNull().default(0),
    owner: text("owner").notNull(),
    requestId: text("request_id").notNull(),
    campusId: text("campus_id").notNull().default("myasn20"),
    date: text("menu_date").notNull(),
    slot: text("pickup_slot").notNull(),
    lines: text("lines").notNull(),
    total: integer("total").notNull(),
    status: text("status").notNull().default("received"),
  },
  (t) => [
    uniqueIndex("owner_request").on(t.owner, t.requestId),
    uniqueIndex("campus_day_pickup_code").on(t.campusId, t.date, t.pickupCode),
    uniqueIndex("campus_pickup_cell").on(t.campusId, t.pickupCell),
  ],
);
