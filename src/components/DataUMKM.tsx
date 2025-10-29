import React, { useState } from 'react';
import { Search, Filter, Eye, Edit2, Trash2, MapPin, Phone, Mail, Building2 } from 'lucide-react';
import { UMKM } from '../types/umkm';

interface DataUMKMProps {
  umkmList: UMKM[];
  onEdit: (umkm: UMKM) => void;
  onDelete: (id: string) => void;
}

const DataUMKM: React.FC<DataUMKMProps> = ({ umkmList, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('Semua Kategori');
  const [selectedUMKM, setSelectedUMKM] = useState<UMKM | null>(null);

  const kategoriList = ['Semua Kategori', ...Array.from(new Set(umkmList.map(u => u.kategori)))];

  const filteredUMKM = umkmList.filter((umkm) => {
    const matchSearch =
      umkm.namaUsaha.toLowerCase().includes(searchTerm.toLowerCase()) ||
      umkm.pemilik.toLowerCase().includes(searchTerm.toLowerCase()) ||
      umkm.alamat.toLowerCase().includes(searchTerm.toLowerCase());
    const matchKategori =
      selectedKategori === 'Semua Kategori' || umkm.kategori === selectedKategori;
    return matchSearch && matchKategori;
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Data UMKM</h2>
        <p className="text-gray-600">Kelola dan lihat data UMKM terdaftar</p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama usaha, pemilik, atau alamat..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedKategori}
              onChange={(e) => setSelectedKategori(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white cursor-pointer"
            >
              {kategoriList.map((kategori) => (
                <option key={kategori} value={kategori}>
                  {kategori}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="text-sm text-gray-600 mb-4">
          Menampilkan {filteredUMKM.length} dari {umkmList.length} UMKM
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Nama Usaha
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Pemilik
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Kategori
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Kota
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUMKM.map((umkm) => (
                <tr key={umkm.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-medium text-gray-800">{umkm.namaUsaha}</div>
                    <div className="text-xs text-gray-500">{umkm.noTelepon}</div>
                  </td>
                  <td className="px-4 py-4 text-gray-700">{umkm.pemilik}</td>
                  <td className="px-4 py-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      {umkm.kategori}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-700">{umkm.kotaKabupaten}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        umkm.status === 'Aktif'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {umkm.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedUMKM(umkm)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => onEdit(umkm)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Yakin ingin menghapus ${umkm.namaUsaha}?`)) {
                            onDelete(umkm.id);
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredUMKM.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">Tidak ada data UMKM yang ditemukan</p>
            <p className="text-sm text-gray-500">Coba ubah kata kunci pencarian atau filter Anda.</p>
          </div>
        )}
      </div>

      {selectedUMKM && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedUMKM(null)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold text-gray-800">{selectedUMKM.namaUsaha}</h3>
              <p className="text-sm text-gray-600">{selectedUMKM.kategori}</p>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div className="col-span-1 md:col-span-2">
                    <h4 className="font-semibold text-gray-700 mb-1">Deskripsi</h4>
                    <p className="text-gray-600">{selectedUMKM.deskripsi}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Pemilik</h4>
                    <p className="text-gray-600">{selectedUMKM.pemilik}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Tahun Berdiri</h4>
                    <p className="text-gray-600">{selectedUMKM.tahunBerdiri}</p>
                </div>
                <div className="col-span-1 md:col-span-2">
                    <h4 className="font-semibold text-gray-700 mb-1">Alamat</h4>
                    <p className="text-gray-600 flex items-start gap-2"><MapPin size={16} className="mt-1 flex-shrink-0"/> {`${selectedUMKM.alamat}, ${selectedUMKM.kelurahan}, ${selectedUMKM.kecamatan}, ${selectedUMKM.kotaKabupaten}, ${selectedUMKM.provinsi}`}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Kontak</h4>
                    <p className="text-gray-600 flex items-center gap-2"><Phone size={14}/> {selectedUMKM.noTelepon}</p>
                    <p className="text-gray-600 flex items-center gap-2"><Mail size={14}/> {selectedUMKM.email}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Omzet Bulanan</h4>
                    <p className="text-gray-600 font-medium text-green-600">{formatCurrency(selectedUMKM.omzetBulanan)}</p>
                </div>
                 <div className="col-span-1 md:col-span-2">
                    <h4 className="font-semibold text-gray-700 mb-1">Legalitas</h4>
                    <div className="flex flex-wrap gap-2">
                        {selectedUMKM.legalitas.map(l => <span key={l} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">{l}</span>)}
                    </div>
                </div>
            </div>
            <div className="p-4 bg-gray-50 text-right rounded-b-xl">
              <button onClick={() => setSelectedUMKM(null)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataUMKM;
