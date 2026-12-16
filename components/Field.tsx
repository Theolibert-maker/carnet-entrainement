import { type InputHTMLAttributes } from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function Field(props: FieldProps) {
  const { label, ...inputProps } = props;
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {label}
      <input
        className="rounded border border-zinc-300 bg-white px-3 py-2 font-normal"
        {...inputProps}
      />
    </label>
  );
}
