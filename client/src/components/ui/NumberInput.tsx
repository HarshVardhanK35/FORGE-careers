import Input from "./Input";
import type { InputProps } from "./Input";

// A whole-number field with a limit: the keyboard on a phone shows digits, and the range is written beside the label ("0–40").
export default function NumberInput({ min, max, ...rest }: Omit<InputProps, "type" | "inputMode" | "counter" | "min" | "max"> & { min: number; max: number }) {
  return <Input type="number" inputMode="numeric" min={min} max={max} counter={`${min}–${max}`} {...rest} />;
}
