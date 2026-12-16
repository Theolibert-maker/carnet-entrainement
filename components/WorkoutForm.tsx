import Button from "@/components/Button";
import Field from "@/components/Field";
import Select from "@/components/Select";
import TextArea from "@/components/TextArea";
import { sports } from "@/lib/sports";

type WorkoutFormProps = {
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
  workout?: {
    sport: string;
    workoutDate: string;
    duration: number;
    distance: number | null;
    comment: string | null;
  };
};

export default function WorkoutForm(props: WorkoutFormProps) {
  return (
    <form action={props.action} className="mt-6 flex flex-col gap-4">
      <Select
        label="Sport"
        name="sport"
        options={sports}
        required
        defaultValue={props.workout?.sport ?? ""}
      />
      <Field
        label="Date de la séance"
        name="workoutDate"
        type="date"
        required
        defaultValue={props.workout?.workoutDate}
      />
      <Field
        label="Durée (minutes)"
        name="duration"
        type="number"
        min={1}
        step={1}
        required
        defaultValue={props.workout?.duration}
      />
      <Field
        label="Distance en km (facultatif)"
        name="distance"
        type="number"
        min={0}
        step={0.01}
        defaultValue={props.workout?.distance ?? ""}
      />
      <TextArea
        label="Commentaire (facultatif)"
        name="comment"
        defaultValue={props.workout?.comment ?? ""}
      />
      <Button type="submit" className="self-start">
        {props.submitLabel}
      </Button>
    </form>
  );
}
