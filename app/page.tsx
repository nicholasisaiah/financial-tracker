import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold text-primary mb-3">💰</h1>
              <h2 className="fw-bold text-dark mb-2">Financial Tracker</h2>
              <p className="text-muted mb-4">Kelola keuangan Anda dengan mudah dan efisien</p>
            </div>

            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h5 className="card-title fw-bold">Informasi Project</h5>
                </div>
                
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <span className="text-muted">Nama</span>
                    <span className="fw-semibold">Nicholas Isaiah</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <span className="text-muted">NIM</span>
                    <span className="fw-semibold">535240144</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="text-muted">Topik Project</span>
                    <span className="fw-semibold">Aplikasi Pencatat Keuangan</span>
                  </div>
                </div>

                <Link 
                  href="/transactions" 
                  className="btn btn-primary btn-lg w-100 py-3 fw-semibold"
                >
                  Mulai Sekarang
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}