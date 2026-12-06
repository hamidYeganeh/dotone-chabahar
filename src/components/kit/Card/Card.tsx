import { cardSlots } from "./Card.styles";
import type { FC } from "react";
import { cn } from "cn";
import type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardActionProps,
  CardContentProps,
  CardFooterProps,
} from "./Card.types";

const styles = cardSlots();

const Card: FC<CardProps> = (inputProps) => {
  const { className, size = "default", ...props } = inputProps;
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(styles.cardDiv(), className)}
      {...props}
    />
  );
};

const CardHeader: FC<CardHeaderProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="card-header"
      className={cn(styles.cardHeaderDiv(), className)}
      {...props}
    />
  );
};

const CardTitle: FC<CardTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="card-title"
      className={cn(styles.cardTitleDiv(), className)}
      {...props}
    />
  );
};

const CardDescription: FC<CardDescriptionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="card-description"
      className={cn(styles.cardDescriptionDiv(), className)}
      {...props}
    />
  );
};

const CardAction: FC<CardActionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="card-action"
      className={cn(styles.cardActionDiv(), className)}
      {...props}
    />
  );
};

const CardContent: FC<CardContentProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="card-content"
      className={cn(styles.cardContentDiv(), className)}
      {...props}
    />
  );
};

const CardFooter: FC<CardFooterProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="card-footer"
      className={cn(styles.cardFooterDiv(), className)}
      {...props}
    />
  );
};

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
