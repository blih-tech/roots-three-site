import "./globals.css";
import Portal from "../components/portal";
export const metadata={title:{default:"Brand Guidelines | Roots Three",template:"%s | Roots Three"},description:"Explore the Roots Three brand identity, visual standards, typography, color system and brand applications."};
export const viewport={themeColor:"#101820"};
export default function RootLayout({children}){return <html lang="en"><body><Portal>{children}</Portal></body></html>;}
