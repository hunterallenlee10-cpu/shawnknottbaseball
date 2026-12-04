import { Big_Shoulders, Public_Sans } from "next/font/google";

/**
 * Big Shoulders Display now ships on Google Fonts as "Big Shoulders" with an optical size axis.
 * The Display cut is opsz 72, set in globals.css on every .font-display element.
 */
export const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  variable: "--font-big-shoulders",
  fallback: ["Arial Narrow", "sans-serif"],
  adjustFontFallback: false,
});

export const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-public-sans",
});
