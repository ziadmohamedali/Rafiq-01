import tasklyLogo from "../../../assets/taskly-logo.svg";

export function AuthHeader() {
  return (
    <header className="h-16 bg-[#FAFAFA] sm:h-20">
      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2">
          <img
            alt=""
            aria-hidden="true"
            className="h-5 w-[18px] shrink-0"
            height={20}
            src={tasklyLogo}
            width={18}
          />
          <span className="text-sm leading-5 font-bold tracking-[0.02em] text-[#001848]">
            TASKLY
          </span>
        </div>
      </div>
    </header>
  );
}
