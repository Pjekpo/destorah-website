import { NavBar } from "@/components/header";

export default function InfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="pt-32 pb-24 px-4 sm:px-16 md:px-20">
        <article className="mx-auto max-w-3xl text-[#3B3B3B] leading-relaxed [&_h1]:text-3xl [&_h1]:sm:text-4xl [&_h1]:font-medium [&_h1]:text-[#262626] [&_h1]:mb-6 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-[#262626] [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1 [&_a]:text-[#416422] [&_a]:underline">
          {children}
        </article>
      </main>
    </>
  );
}
