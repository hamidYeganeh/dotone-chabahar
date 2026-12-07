import { AuthSignInWidget } from "../../widgets/AuthSignInWidget";

export function SignInFormSection({ onNewRider }: { onNewRider: () => void }) {
  return (
    <div className="flex flex-1 rounded-t-theme-2xl bg-background text-foreground">
      <AuthSignInWidget onNewRider={onNewRider} />
    </div>
  );
}
