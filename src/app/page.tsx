import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { links } from "@/lib/links";

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-16 sm:px-10 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-200/40 blur-3xl dark:bg-orange-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 translate-x-1/4 translate-y-1/4 rounded-full bg-amber-100/50 blur-3xl dark:bg-amber-500/10"
      />

      <ThemeToggle />

      <div className="relative flex w-full max-w-sm flex-col items-center gap-12">
        <ProfileHeader
          name="권태양"
          intro="풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요"
          photoSrc="/profile.jpg"
        />
        <LinkList links={links} />
      </div>
    </main>
  );
}
