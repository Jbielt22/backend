const { mysqlTable, int, varchar, timestamp } = require("drizzle-orm/mysql-core");

const user = mysqlTable("user", {
  id: int("id").primaryKey().autoincrement(),
  nama: varchar("nama", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).default("user"),
  created_at: timestamp("created_at").defaultNow(),
});

module.exports = { user };
