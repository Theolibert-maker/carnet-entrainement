import {
  date,
  integer,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const workoutsTable = pgTable("workouts", {
  id: serial().primaryKey(),
  sport: varchar({ length: 50 }).notNull(),
  workoutDate: date().notNull(),
  duration: integer().notNull(),
  distance: real(),
  comment: text(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
