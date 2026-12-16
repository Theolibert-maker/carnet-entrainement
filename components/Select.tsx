import { type SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: string[];
};

export default function Select(props: SelectProps) {
  const { label, options, ...selectProps } = props;
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {label}
      <select
        className="rounded border border-zinc-300 bg-white px-3 py-2 font-normal"
        {...selectProps}
      >
        <option value="">Choisir…</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
