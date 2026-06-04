import type { Metadata } from "next";
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import RouteChangeResetter from "@/components/RouteChangeResetter";

export const metadata: Metadata = {
  title: "E-Commerce",
  description: "Web selling household appliances use Next.js",
};
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <html lang="en">
    //   <body
    //     className={`min-h-screen w-full ${plusJakarta.className}`}
    //     style={{ WebkitTextFillColor: "inherit" }}
    //   >
    //     <div className="mx-auto max-w-[1440px]">
    //       {/* <TopBar /> */}
    //       <div className="flex w-full pt-31">
    //         {/* <div className="min-h-screen min-w-[290px]">
    //           <SideBar /></div> */}
    //         <main className="flex-1 bg-gray-100">{children}</main>
    //       </div>
    //       {/* <Footer /> */}
    //     </div>
    //   </body>
    // </html>
    <html lang="en">
      <body
        className={`min-h-screen w-full ${plusJakarta.className}`}
        style={{ WebkitTextFillColor: "inherit" }}
      >
        <RouteChangeResetter />
        {children}
      </body>
    </html>
  );
}
