'use client';

import { useState, useEffect } from 'react';
import { Transaction, categories } from '../types/transaction';
import Link from 'next/link';

export default function TransactionList() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: 0,
    type: 'expense' as 'income' | 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // Load from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      setTransactions(JSON.parse(saved));
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoading]);

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTransaction.description || !newTransaction.category) return;

    const transaction: Transaction = {
      ...newTransaction,
      id: Date.now().toString(),
    };

    setTransactions([...transactions, transaction]);
    setNewTransaction({
      description: '',
      amount: 0,
      type: 'expense',
      category: '',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="row">
      <div className="col-md-4">
        {/* Card Tambah Transaksi */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0">
            <h6 className="card-title mb-0 fw-semibold">Tambah Transaksi</h6>
          </div>
          <div className="card-body">
            <form onSubmit={addTransaction}>
              <div className="mb-3">
                <label className="form-label">Deskripsi</label>
                <input
                  type="text"
                  className="form-control"
                  value={newTransaction.description}
                  onChange={(e) => setNewTransaction({
                    ...newTransaction,
                    description: e.target.value
                  })}
                  placeholder="Contoh: Belanja bulanan"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Jumlah (Rp)</label>
                <input
                  type="number"
                  className="form-control"
                  value={newTransaction.amount === 0 ? '' : newTransaction.amount}
                  onChange={(e) => {
                    const value = e.target.value;
                    const numericValue = value === '' ? 0 : parseFloat(value);
                    setNewTransaction({
                      ...newTransaction,
                      amount: numericValue
                    });
                  }}
                  min="0"
                  placeholder="0"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Tipe</label>
                <select
                  className="form-select"
                  value={newTransaction.type}
                  onChange={(e) => setNewTransaction({
                    ...newTransaction,
                    type: e.target.value as 'income' | 'expense',
                    category: ''
                  })}
                >
                  <option value="expense">Pengeluaran</option>
                  <option value="income">Pemasukan</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Kategori</label>
                <select
                  className="form-select"
                  value={newTransaction.category}
                  onChange={(e) => setNewTransaction({
                    ...newTransaction,
                    category: e.target.value
                  })}
                  required
                >
                  <option value="">Pilih Kategori</option>
                  {categories[newTransaction.type].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Tanggal</label>
                <input
                  type="date"
                  className="form-control"
                  value={newTransaction.date}
                  onChange={(e) => setNewTransaction({
                    ...newTransaction,
                    date: e.target.value
                  })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Catatan (opsional)</label>
                <textarea
                  className="form-control"
                  rows={2}
                  value={newTransaction.notes}
                  onChange={(e) => setNewTransaction({
                    ...newTransaction,
                    notes: e.target.value
                  })}
                  placeholder="Tambahkan catatan..."
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold">
                Tambah Transaksi
              </button>
            </form>
          </div>
        </div>

        {/* Card Ringkasan Keuangan */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-0">
            <h6 className="card-title mb-0 fw-semibold">Ringkasan</h6>
          </div>
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted">Pemasukan</span>
              <span className="text-success fw-semibold">Rp {totalIncome.toLocaleString()}</span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted">Pengeluaran</span>
              <span className="text-danger fw-semibold">Rp {totalExpense.toLocaleString()}</span>
            </div>
            <hr className="my-2" />
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-semibold">Saldo</span>
              <span className={`fw-bold ${balance >= 0 ? 'text-success' : 'text-danger'}`}>
                Rp {balance.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-8">
        {/* Card Daftar Transaksi */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <h6 className="card-title mb-0 fw-semibold">Daftar Transaksi</h6>
            <span className="badge bg-primary">{transactions.length}</span>
          </div>
          <div className="card-body">
            {transactions.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-muted mb-0">Belum ada transaksi</p>
                <small className="text-muted">Mulai dengan menambahkan transaksi pertama Anda</small>
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {transactions.map(transaction => (
                  <div key={transaction.id} className="list-group-item px-0 py-3 border-bottom">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="flex-grow-1">
                        <Link 
                          href={`/transactions/${transaction.id}`} 
                          className="text-decoration-none text-dark"
                        >
                          <h6 className="mb-1 fw-semibold">{transaction.description}</h6>
                        </Link>
                        <small className="text-muted">
                          {new Date(transaction.date).toLocaleDateString('id-ID')} • {transaction.category}
                        </small>
                      </div>
                      <div className="d-flex align-items-center">
                        <span className={`fw-semibold ${transaction.type === 'income' ? 'text-success' : 'text-danger'}`}>
                          {transaction.type === 'income' ? '+' : '-'} 
                          Rp {transaction.amount.toLocaleString()}
                        </span>
                        <button
                          className="btn btn-sm btn-outline-danger ms-3"
                          onClick={() => deleteTransaction(transaction.id)}
                          title="Hapus transaksi"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}