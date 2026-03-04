import React from 'react';
import { ArrowUpCircle, ArrowDownCircle, Wallet, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { motion } from 'motion/react';

interface SummaryCardsProps {
  totalIn: number;
  totalOut: number;
  balance: number;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ totalIn, totalOut, balance }) => {
  const cards = [
    {
      title: 'Total Pemasukan',
      amount: totalIn,
      icon: ArrowUpCircle,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100'
    },
    {
      title: 'Total Pengeluaran',
      amount: totalOut,
      icon: ArrowDownCircle,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      border: 'border-rose-100'
    },
    {
      title: 'Sisa Saldo',
      amount: balance,
      icon: Wallet,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`bg-white p-6 rounded-2xl border ${card.border} shadow-sm hover:shadow-md transition-shadow duration-300`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`${card.bg} p-3 rounded-xl`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <TrendingUp className="w-5 h-5 text-slate-300" />
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">{card.title}</p>
          <h3 className={`text-2xl font-bold text-slate-800`}>
            {formatCurrency(card.amount)}
          </h3>
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;
