import React, { useState } from 'react';
import { FileDown, Calendar, Loader2 } from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatDate } from '../utils/format';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Export: React.FC = () => {
  const { user } = useAuth();
  const { transactions, fetchTransactions } = useTransactions();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleExport = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Fetch data based on selected range
      const { data: filteredData, error } = await (async () => {
        // We use a temporary fetch to get exactly what's needed for the PDF
        // without affecting the main transaction state necessarily
        const { supabase } = await import('../lib/supabase');
        let query = supabase
          .from('transactions')
          .select('*')
          .eq('user_id', user?.id)
          .order('date', { ascending: true });

        if (startDate) query = query.gte('date', startDate);
        if (endDate) query = query.lte('date', endDate);

        return await query;
      })();

      if (error) throw error;
      if (!filteredData || filteredData.length === 0) {
        alert('Tidak ada data transaksi pada rentang tanggal tersebut.');
        return;
      }

      const doc = new jsPDF();

      // Header
      doc.setFontSize(20);
      doc.setTextColor(16, 185, 129); // Emerald 600
      doc.text('Laporan Rekap Keuangan', 14, 22);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139); // Slate 500
      doc.text(`User: ${user?.email}`, 14, 30);
      doc.text(`Periode: ${startDate ? formatDate(startDate) : 'Awal'} s/d ${endDate ? formatDate(endDate) : 'Sekarang'}`, 14, 35);
      doc.text(`Dicetak pada: ${formatDate(new Date().toISOString())}`, 14, 40);

      // Summary
      const totalIn = filteredData
        .filter(t => t.type === 'masuk')
        .reduce((acc, curr) => acc + curr.amount, 0);
      const totalOut = filteredData
        .filter(t => t.type === 'keluar')
        .reduce((acc, curr) => acc + curr.amount, 0);
      const balance = totalIn - totalOut;

      // Table
      const tableData = filteredData.map(t => [
        formatDate(t.date),
        t.type === 'masuk' ? 'Pemasukan' : 'Pengeluaran',
        formatCurrency(t.amount),
        t.description || '-'
      ]);

      autoTable(doc, {
        startY: 50,
        head: [['Tanggal', 'Jenis', 'Nominal', 'Keterangan']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [16, 185, 129] },
        styles: { fontSize: 9 },
      });

      // Footer Summary
      const finalY = (doc as any).lastAutoTable.finalY + 10;
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59); // Slate 800
      doc.text(`Total Pemasukan: ${formatCurrency(totalIn)}`, 14, finalY);
      doc.text(`Total Pengeluaran: ${formatCurrency(totalOut)}`, 14, finalY + 7);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`Sisa Saldo Akhir: ${formatCurrency(balance)}`, 14, finalY + 17);

      doc.save(`Laporan_Keuangan_${startDate || 'Awal'}_${endDate || 'Sekarang'}.pdf`);
    } catch (err: any) {
      console.error(err);
      alert('Gagal mengekspor PDF: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Export Laporan PDF</h1>
        <p className="text-slate-500">Unduh rekap keuangan Anda dalam format PDF yang rapi.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
        <div className="bg-emerald-50 p-6 rounded-2xl mb-8 flex items-center gap-4">
          <div className="bg-emerald-600 p-3 rounded-xl">
            <FileDown className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-emerald-900">Siapkan Laporan</h3>
            <p className="text-sm text-emerald-700">Pilih rentang tanggal untuk laporan Anda.</p>
          </div>
        </div>

        <form onSubmit={handleExport} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Dari Tanggal
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Sampai Tanggal
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Mengekspor...
              </>
            ) : (
              <>
                <FileDown className="w-5 h-5" />
                Download Laporan PDF
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Export;
