import { cardSlots } from "./Card.styles";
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

function Card(inputProps: CardProps) {
  const { className, size = "default", ...props } = inputProps;
  const divClassName = cn(styles.cardDiv(), className);
  return (
    <div
      data-slot="card"
      data-size={size}
      className={divClassName}
      {...props}
    />
  );
}

function CardHeader(inputProps: CardHeaderProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.cardHeaderDiv(), className);
  return <div data-slot="card-header" className={divClassName} {...props} />;
}

function CardTitle(inputProps: CardTitleProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.cardTitleDiv(), className);
  return <div data-slot="card-title" className={divClassName} {...props} />;
}

function CardDescription(inputProps: CardDescriptionProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.cardDescriptionDiv(), className);
  return (
    <div data-slot="card-description" className={divClassName} {...props} />
  );
}

function CardAction(inputProps: CardActionProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.cardActionDiv(), className);
  return <div data-slot="card-action" className={divClassName} {...props} />;
}

function CardContent(inputProps: CardContentProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.cardContentDiv(), className);
  return <div data-slot="card-content" className={divClassName} {...props} />;
}

function CardFooter(inputProps: CardFooterProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.cardFooterDiv(), className);
  return <div data-slot="card-footer" className={divClassName} {...props} />;
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
