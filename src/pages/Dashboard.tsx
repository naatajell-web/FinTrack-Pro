import React, { useState } from 'react';
import { Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import SummaryCards from '../components/SummaryCards';
import TransactionTable from '../components/TransactionTable';
import TransactionForm from '../components/TransactionForm';

const Dashboard: React.FC = () => {
  const { transactions, loading, addTransaction } = useTransactions();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const totalIn = transactions
    .filter(t => t.type === 'masuk')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalOut = transactions
    .filter(t => t.type === 'keluar')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = totalIn - totalOut;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-500">Ringkasan keuangan Anda hari ini.</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-emerald-100 transition-all"
        >
          <Plus className="w-5 h-5" />
          Transaksi Baru
        </button>
      </div>

      <SummaryCards totalIn={totalIn} totalOut={totalOut} balance={balance} />

      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800">Transaksi Terbaru</h2>
          <Link to="/transactions" className="text-emerald-600 text-sm font-bold flex items-center gap-1 hover:underline">
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        {loading ? (
          <div className="bg-white p-10 rounded-2xl border border-slate-100 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-400">Memuat data...</p>
          </div>
        ) : (
          <TransactionTable transactions={transactions} limit={5} />
        )}
      </div>

      <TransactionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={addTransaction}
      />
    </div>
  );
};

export default Dashboard;
