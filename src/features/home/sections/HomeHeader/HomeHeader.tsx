import { Logo } from "@common/Logo";

export function HomeHeader() {
  return (
    <div className="relative isolate bg-linear-to-b from-secondary/15 to-background to-[190px] px-theme-md before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-full before:bg-[url('/home/clouds.svg')] before:bg-size-[100%_100%] before:bg-no-repeat">
      <div className="grid h-24 place-items-center">
        <Logo />
      </div>
    </div>
  );
}
