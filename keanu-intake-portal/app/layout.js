import './globals.css';

export const metadata = {
  title: 'Official Inquiries, Appointments & Imposter Reporting',
  description: 'Official management intake portal for appointment requests, sponsorships, and imposter reports.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}