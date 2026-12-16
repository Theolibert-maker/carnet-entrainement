import Link from "next/link";
import WorkoutMeta from "@/components/WorkoutMeta";
import { getWorkouts } from "@/lib/workouts";

export const instant = false;

export default async function HomePage() {
  const workouts = await getWorkouts();
  const totalMinutes = workouts.reduce(
    (total, workout) => total + workout.duration,
    0,
  );
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Mes séances</h1>
        <Link
          href="/workouts/new"
          className="rounded bg-zinc-900 px-4 py-2 font-semibold text-white hover:bg-zinc-700"
        >
          Ajouter une séance
        </Link>
      </div>
      <p className="mt-4 text-zinc-700">
        {workouts.length} {workouts.length > 1 ? "séances" : "séance"} ·{" "}
        {totalMinutes} minutes au total
      </p>
      {workouts.length === 0 && (
        <p className="mt-6 text-zinc-600">Aucune séance pour l&apos;instant.</p>
      )}
      <ul className="mt-6 flex flex-col gap-4">
        {workouts.map((workout) => (
          <li key={workout.id}>
            <article className="rounded-lg border border-zinc-200 bg-white p-4">
              <h2 className="text-xl font-semibold">
                <Link
                  href={`/workouts/${workout.id}`}
                  className="hover:underline"
                >
                  {workout.sport}
                </Link>
              </h2>
              <WorkoutMeta
                workoutDate={workout.workoutDate}
                duration={workout.duration}
                distance={workout.distance}
              />
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
