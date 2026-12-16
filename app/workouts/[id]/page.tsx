import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import WorkoutMeta from "@/components/WorkoutMeta";
import { deleteWorkout } from "@/lib/actions";
import { getWorkout } from "@/lib/workouts";

export const instant = false;

type WorkoutPageProps = {
  params: Promise<{ id: string }>;
};

export default async function WorkoutPage(props: WorkoutPageProps) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) {
    notFound();
  }
  const workout = await getWorkout(id);
  if (!workout) {
    notFound();
  }
  return (
    <article>
      <h1 className="text-3xl font-bold">{workout.sport}</h1>
      <WorkoutMeta
        workoutDate={workout.workoutDate}
        duration={workout.duration}
        distance={workout.distance}
      />
      <h2 className="mt-6 text-xl font-semibold">Commentaire</h2>
      <p className="mt-2 whitespace-pre-line">
        {workout.comment ?? "Pas de commentaire."}
      </p>
      <p className="mt-6 text-sm text-zinc-600">
        Ajoutée le{" "}
        <time dateTime={workout.createdAt.toISOString()}>
          {workout.createdAt.toLocaleString("fr-BE", {
            dateStyle: "long",
            timeStyle: "short",
            timeZone: "Europe/Brussels",
          })}
        </time>
      </p>
      <div className="mt-8 flex items-center gap-4">
        <Link
          href={`/workouts/${workout.id}/edit`}
          className="rounded border border-zinc-900 px-4 py-2 font-semibold hover:bg-zinc-100"
        >
          Modifier
        </Link>
        <form action={deleteWorkout.bind(null, workout.id)}>
          <Button type="submit" variant="danger">
            Supprimer
          </Button>
        </form>
      </div>
    </article>
  );
}
