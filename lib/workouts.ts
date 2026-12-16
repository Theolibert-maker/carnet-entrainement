import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { workoutsTable } from "@/db/schema";

export async function getWorkouts() {
  return await db
    .select()
    .from(workoutsTable)
    .orderBy(desc(workoutsTable.workoutDate), desc(workoutsTable.createdAt));
}

export async function getWorkout(id: number) {
  const workouts = await db
    .select()
    .from(workoutsTable)
    .where(eq(workoutsTable.id, id));
  return workouts[0];
}
