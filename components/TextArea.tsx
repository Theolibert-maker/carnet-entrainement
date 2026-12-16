import { type TextareaHTMLAttributes } from "react";

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export default function TextArea(props: TextAreaProps) {
  const { label, ...textareaProps } = props;
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {label}
      <textarea
        rows={6}
        className="rounded border border-zinc-300 bg-white px-3 py-2 font-normal"
        {...textareaProps}
      />
    </label>
  );
}
