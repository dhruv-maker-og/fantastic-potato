export const metadata = {
  title: 'Next.js 15 Sample App',
  description: 'Demo app for Next.js 15 to 16 upgrade',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
