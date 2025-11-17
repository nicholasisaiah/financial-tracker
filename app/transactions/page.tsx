import TransactionList from '../../components/TransactionList';

export default function TransactionsPage() {
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 fw-bold text-dark mb-1">Kelola Transaksi</h1>
          <p className="text-muted">Tambah dan kelola pemasukan & pengeluaran Anda</p>
        </div>
        <a href="/" className="btn btn-outline-secondary">
          ← Kembali
        </a>
      </div>
      <TransactionList />
    </div>
  );
}