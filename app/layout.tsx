import 'bootstrap/dist/css/bootstrap.min.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Financial Tracker - Kelola Keuangan',
  description: 'Aplikasi pencatat keuangan pribadi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-light">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand fw-bold d-flex align-items-center" href="/">
              <span className="me-2">💰</span>
              Financial Tracker
            </Link>
            <div className="navbar-nav ms-auto">
              <Link className="nav-link" href="/">
                Home
              </Link>
              <Link className="nav-link" href="/transactions">
                Transaksi
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}