import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Tipstiq",
  description: "The ethical tipping platform for creators and fans",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Critical for responsiveness */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>

      <body
        className="
          min-h-screen
          overflow-x-hidden
          antialiased
          bg-white
          scroll-smooth
        "
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
