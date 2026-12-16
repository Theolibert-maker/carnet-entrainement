import { notFound } from "next/navigation";
import WorkoutForm from "@/components/WorkoutForm";
import { updateWorkout } from "@/lib/actions";
import { formatDate } from "@/lib/format";
import { getWorkout } from "@/lib/workouts";

export const instant = false;

type EditWorkoutPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditWorkoutPage(props: EditWorkoutPageProps) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) {
    notFound();
  }
  const workout = await getWorkout(id);
  if (!workout) {
    notFound();
  }
  return (
    <>
      <h1 className="text-3xl font-bold">
        Modifier la séance du {formatDate(workout.workoutDate)}
      </h1>
      <WorkoutForm
        action={updateWorkout.bind(null, workout.id)}
        submitLabel="Enregistrer"
        workout={workout}
      />
    </>
  );
}
