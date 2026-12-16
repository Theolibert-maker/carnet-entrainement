import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "danger";
};

export default function Button(props: ButtonProps) {
  const { variant = "primary", className, ...buttonProps } = props;
  const colors =
    variant === "danger"
      ? "bg-red-600 hover:bg-red-700"
      : "bg-zinc-900 hover:bg-zinc-700";
  return (
    <button
      className={`rounded px-4 py-2 font-semibold text-white ${colors} ${className ?? ""}`}
      {...buttonProps}
    />
  );
}
