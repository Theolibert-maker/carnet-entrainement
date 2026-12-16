"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { workoutsTable } from "@/db/schema";

function readWorkoutForm(formData: FormData) {
  const distance = String(formData.get("distance") ?? "").trim();
  const comment = String(formData.get("comment") ?? "").trim();
  return {
    sport: String(formData.get("sport")),
    workoutDate: String(formData.get("workoutDate")),
    duration: Number(formData.get("duration")),
    distance: distance === "" ? null : Number(distance),
    comment: comment === "" ? null : comment,
  };
}

export async function createWorkout(formData: FormData) {
  const workouts = await db
    .insert(workoutsTable)
    .values(readWorkoutForm(formData))
    .returning({ id: workoutsTable.id });
  revalidatePath("/");
  redirect(`/workouts/${workouts[0].id}`);
}

export async function updateWorkout(id: number, formData: FormData) {
  await db
    .update(workoutsTable)
    .set(readWorkoutForm(formData))
    .where(eq(workoutsTable.id, id));
  revalidatePath("/");
  revalidatePath(`/workouts/${id}`);
  redirect(`/workouts/${id}`);
}

export async function deleteWorkout(id: number) {
  await db.delete(workoutsTable).where(eq(workoutsTable.id, id));
  revalidatePath("/");
  redirect("/");
}
