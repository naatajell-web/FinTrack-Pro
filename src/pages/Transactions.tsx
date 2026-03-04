import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { useTransactions, Transaction } from '../hooks/useTransactions';
import TransactionTable from '../components/TransactionTable';
import TransactionForm from '../components/TransactionForm';
import { formatInputDate } from '../utils/format';

const Transactions: React.FC = () => {
  const { transactions, loading, addTransaction, updateTransaction, deleteTransaction, fetchTransactions } = useTransactions();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingTransaction(null);
  };

  const handleFormSubmit = async (data: any) => {
    if (editingTransaction) {
      await updateTransaction(editingTransaction.id, data);
    } else {
      await addTransaction(data);
    }
  };

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTransactions(startDate, endDate);
  };

  const resetFilter = () => {
    setStartDate('');
    setEndDate('');
    fetchTransactions();
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Riwayat Transaksi</h1>
          <p className="text-slate-500">Kelola semua pemasukan dan pengeluaran Anda.</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-emerald-100 transition-all"
        >
          <Plus className="w-5 h-5" />
          Transaksi Baru
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
        <form onSubmit={handleFilter} className="flex flex-col md:flex-row items-end gap-4">
          <div className="w-full md:w-auto flex-1">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Dari Tanggal</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div className="w-full md:w-auto flex-1">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Sampai Tanggal</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div className="w-full md:w-auto flex gap-2">
            <button
              type="submit"
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-800 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-900 transition-all"
            >
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button
              type="button"
              onClick={resetFilter}
              className="flex-1 md:flex-none bg-slate-100 text-slate-600 px-6 py-2 rounded-xl font-bold hover:bg-slate-200 transition-all"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="bg-white p-10 rounded-2xl border border-slate-100 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-400">Memuat data...</p>
        </div>
      ) : (
        <TransactionTable 
          transactions={transactions} 
          onEdit={handleEdit} 
          onDelete={deleteTransaction} 
        />
      )}

      <TransactionForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        initialData={editingTransaction}
      />
    </div>
  );
};

export default Transactions;
