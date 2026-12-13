import { real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const timezonesTable = sqliteTable("timezones", {
  zone: text().primaryKey(),
  name: text(),
  utcOffset: real().notNull(),
});

export const usersTable = sqliteTable("users", {
  id: text().$type<number>().primaryKey(),
  homeTimezone: text(),
});
