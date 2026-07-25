import { Toaster } from "react-hot-toast";
import "./globals.css";
import { NextUIProvider } from "@nextui-org/react";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata = {
  title: "SPSPL",
  description: "Shri Publication and Stationary Pvt. Ltd. HR Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="scrollbar-hidden">
        <NextUIProvider locale="en-IN">
          <ThemeProvider>{children}</ThemeProvider>
          <Toaster />
        </NextUIProvider>
      </body>
    </html>
  );
}
