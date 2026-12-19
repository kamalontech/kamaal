import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import Navigation from "./navigation";
import SiteFooter from "./site-footer";
export const metadata:Metadata={metadataBase:new URL("https://kamaal.com.au"),icons:{icon:"/favicon.png"}};
export default function RootLayout({children}: {children: ReactNode}) { return <html lang="en-AU"><body><Navigation/>{children}<SiteFooter/></body></html>; }
