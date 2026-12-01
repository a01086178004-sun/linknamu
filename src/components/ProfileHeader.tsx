import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  intro: string;
  photoSrc?: string;
};

export default function ProfileHeader({ name, intro, photoSrc }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-b from-white/70 to-white/30 p-[3px] shadow-[0_10px_30px_-8px_rgba(120,70,30,0.35)] dark:from-white/10 dark:to-white/0 dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] sm:h-[150px] sm:w-[150px]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-foreground/5">
          {photoSrc ? (
            <Image
              src={photoSrc}
              alt={`${name} 프로필 사진`}
              fill
              sizes="150px"
              className="object-cover"
              priority
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-14 w-14 opacity-40"
              aria-hidden="true"
            >
              <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z" />
            </svg>
          )}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/30 via-transparent to-transparent" />
        </div>
      </div>
      <div>
        <h1 className="text-xl font-bold tracking-tight">{name}</h1>
        <p className="mt-1.5 text-sm opacity-60">{intro}</p>
      </div>
    </div>
  );
}
