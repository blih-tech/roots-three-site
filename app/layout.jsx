import "./globals.css";
import localFont from "next/font/local";
import Portal from "../components/portal";

const helveticaNowDisplay = localFont({
  src: [
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ThinIta.ttf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ExtLt.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ExtLtIta.ttf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-LightIta.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-RegIta.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-MedIta.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-BoldIta.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ExtBdIta.ttf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-BlackIta.ttf",
      weight: "900",
      style: "italic",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ExtBlk.ttf",
      weight: "950",
      style: "normal",
    },
    {
      path: "../public/fonts/Helvetica Now Display/HelveticaNowDisplay-ExtBlkIta.ttf",
      weight: "950",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-helvetica",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "../public/fonts/Plus Jakarta Sans/PlusJakartaSans-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/Plus Jakarta Sans/PlusJakartaSans-ExtraLightItalic.ttf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../public/fonts/Plus Jakarta Sans/PlusJakartaSans-VariableFont_wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/fonts/Plus Jakarta Sans/PlusJakartaSans-Italic-VariableFont_wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-jakarta",
});

const notoSansEthiopic = localFont({
  src: [
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/Noto Sans Ethiopic.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/New folder/NotoSansEthiopic-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-ethiopic-sans",
});

const notoSerifEthiopic = localFont({
  src: [
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/Noto Serif Ethiopic/NotoSerifEthiopic-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-ethiopic-serif",
});

export const metadata = {
  title: {
    default: "Brand Guidelines | Roots Three",
    template: "%s | Roots Three",
  },
  description:
    "Explore the Roots Three brand identity, visual standards, typography, color system and brand applications.",
};
export const viewport = { themeColor: "#101820" };
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${helveticaNowDisplay.variable} ${plusJakartaSans.variable} ${notoSansEthiopic.variable} ${notoSerifEthiopic.variable}`}
    >
      <body>
        <Portal>{children}</Portal>
      </body>
    </html>
  );
}
