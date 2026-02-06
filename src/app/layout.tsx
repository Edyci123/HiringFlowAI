import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "PivotTech - Bridge the Soft-Skill Gap in Tech",
    description: "AI-powered platform for soft-skill training and smart recruiting",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <body className="font-sans antialiased">
                {/* Background gradient orbs */}
                <div className="bg-gradient-orb bg-gradient-orb-1" />
                <div className="bg-gradient-orb bg-gradient-orb-2" />

                {/* Main content */}
                <div className="relative z-10">
                    {children}
                </div>
            </body>
        </html>
    );
}
