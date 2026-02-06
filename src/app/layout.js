import "./globals.css";
import Script from "next/script";
import Header from "@/components/Header";
import "bootstrap/dist/css/bootstrap.min.css";

import { ThemeProvider } from "@/context/ThemeContext";
import AuthContextProvider from "@/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthContextProvider>
          <ThemeProvider>
            <Header />
            {children}
          </ThemeProvider>
        </AuthContextProvider>
        {/* Bootstrap JS Bundle */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
