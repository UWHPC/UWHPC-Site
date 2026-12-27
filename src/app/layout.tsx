import { styles } from "@/lib/styles";

// The static routes serve their own documents. Next uses this layout for errors.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <head><style>{styles}</style></head>
      <body>{children}</body>
    </html>
  );
}
