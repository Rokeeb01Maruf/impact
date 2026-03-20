import type { Metadata } from "next";
import Header from "@/components/header";
import Menu from "@/components/menu";
import Friends from "@/components/friends";
export const metadata: Metadata = {
  title: "impact",
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
        <div className="h-full bg-purple-100">
            <Header />
            <div className="flex py-2 gap-x-2 px-12.5 h-[calc(100vh-60px)]">
                <Menu />
                {children}
                <Friends/>
            </div>
        </div>
  );
}