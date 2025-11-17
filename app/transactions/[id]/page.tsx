'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Transaction } from '../../../types/transaction';

export default function TransactionDetail() {
  const params = useParams();
  const router = useRouter();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      const transactions: Transaction[] = JSON.parse(saved);
      const found = transactions.find(t => t.id === params.id);
      setTransaction(found || null);
    }
    setIsLoading(false);
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Memuat data transaksi...</p>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="container mt-4 text-center">
        <div className="card">
          <div className="card-body">
            <p>Transaksi tidak ditemukan</p>
            <button onClick={() => router.back()} className="btn btn-primary">
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Detail Transaksi</h1>
        <button onClick={() => router.back()} className="btn btn-outline-secondary">
          ← Kembali ke Daftar
        </button>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="card-title mb-0">{transaction.description}</h4>
            </div>
            <div className="card-body">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <th style={{ width: '30%' }} className="bg-light">Deskripsi</th>
                    <td>{transaction.description}</td>
                  </tr>
                  <tr>
                    <th style={{ width: '30%' }} className="bg-light">Jumlah</th>
                    <td className={transaction.type === 'income' ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                      {transaction.type === 'income' ? '+' : '-'} 
                      Rp {transaction.amount.toLocaleString('id-ID')}
                    </td>
                  </tr>
                  <tr>
                    <th style={{ width: '30%' }} className="bg-light">Tipe</th>
                    <td>
                      <span className={`badge ${transaction.type === 'income' ? 'bg-success' : 'bg-danger'}`}>
                        {transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th style={{ width: '30%' }} className="bg-light">Kategori</th>
                    <td>{transaction.category}</td>
                  </tr>
                  <tr>
                    <th style={{ width: '30%' }} className="bg-light">Tanggal</th>
                    <td>{new Date(transaction.date).toLocaleDateString('id-ID')}</td>
                  </tr>
                  {transaction.notes && (
                    <tr>
                      <th style={{ width: '30%' }} className="bg-light">Catatan</th>
                      <td>{transaction.notes}</td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-3">
                <button onClick={() => router.back()} className="btn btn-primary">
                  Kembali ke Daftar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}