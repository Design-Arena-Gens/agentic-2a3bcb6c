import './globals.css';

export const metadata = {
  title: 'Abdul Salam CLI',
  description: 'Companion web interface for the Abdul Salam scaffolding CLI.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
