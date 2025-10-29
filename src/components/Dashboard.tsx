import React from 'react';
import { Building2, TrendingUp, Users, DollarSign } from 'lucide-react';
import { UMKMStats, UMKM } from '../types/umkm';

interface DashboardProps {
  umkmList: UMKM[];
}

const Dashboard: React.FC<DashboardProps> = ({ umkmList }) => {
  const stats: UMKMStats = {
    totalUMKM: umkmList.length,
    totalAktif: umkmList.filter(u => u.status === 'Aktif').length,
    totalKaryawan: umkmList.reduce((sum, u) => sum + u.jumlahKaryawan, 0),
    totalOmzetBulanan: umkmList.reduce((sum, u) => sum + u.omzetBulanan, 0),
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const statCards = [
    {
      title: 'Total UMKM',
      value: stats.totalUMKM,
      icon: Building2,
      color: 'bg-blue-500',
      bgLight: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'UMKM Aktif',
      value: stats.totalAktif,
      icon: TrendingUp,
      color: 'bg-green-500',
      bgLight: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Karyawan',
      value: stats.totalKaryawan,
      icon: Users,
      color: 'bg-purple-500',
      bgLight: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      title: 'Omzet Bulanan',
      value: formatCurrency(stats.totalOmzetBulanan),
      icon: DollarSign,
      color: 'bg-orange-500',
      bgLight: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
  ];

  const kategoriStats = umkmList.reduce((acc, umkm) => {
    acc[umkm.kategori] = (acc[umkm.kategori] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topKategori = Object.entries(kategoriStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Dashboard</h2>
        <p className="text-gray-600">Ringkasan data UMKM terdaftar</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bgLight} p-3 rounded-lg`}>
                  <Icon className={stat.textColor} size={24} />
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Kategori UMKM Teratas</h3>
          <div className="space-y-3">
            {topKategori.map(([kategori, jumlah], index) => {
              const percentage = ((jumlah / stats.totalUMKM) * 100).toFixed(0);
              return (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{kategori}</span>
                    <span className="text-gray-600">{jumlah} UMKM</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">UMKM Terbaru</h3>
          <div className="space-y-3">
            {umkmList
              .sort((a, b) => new Date(b.tanggalDaftar).getTime() - new Date(a.tanggalDaftar).getTime())
              .slice(0, 5)
              .map((umkm) => (
                <div
                  key={umkm.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{umkm.namaUsaha}</h4>
                    <p className="text-sm text-gray-600">{umkm.pemilik}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {umkm.kategori}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
