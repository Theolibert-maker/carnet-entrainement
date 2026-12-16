import WorkoutForm from "@/components/WorkoutForm";
import { createWorkout } from "@/lib/actions";

export default function NewWorkoutPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Ajouter une séance</h1>
      <WorkoutForm action={createWorkout} submitLabel="Ajouter" />
    </>
  );
}
