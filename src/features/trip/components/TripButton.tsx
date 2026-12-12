import { Button, type ButtonProps } from "@kit/Button";

type TripButtonProps = Omit<ButtonProps, "shape" | "className"> & {
  className?: string;
};

export function TripButton({ className = "", ...props }: TripButtonProps) {
  return (
    <Button
      {...props}
      className={`w-full min-w-0 rounded-theme-md! ${className}`}
    />
  );
}
