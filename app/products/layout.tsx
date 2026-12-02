import {NavBar} from "@/components/header";


export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <NavBar />
        <main className="flex pt-20 overflow-x-hidden overflow-y-scroll">
          {children}
        </main>
      </>
    );
}