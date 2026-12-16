import { formatDate, formatDistance } from "@/lib/format";

type WorkoutMetaProps = {
  workoutDate: string;
  duration: number;
  distance: number | null;
};

export default function WorkoutMeta(props: WorkoutMetaProps) {
  return (
    <p className="text-sm text-zinc-600">
      <time dateTime={props.workoutDate}>{formatDate(props.workoutDate)}</time>{" "}
      · {props.duration} min
      {props.distance !== null && ` · ${formatDistance(props.distance)}`}
    </p>
  );
}
