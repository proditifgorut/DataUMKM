import React, { useState, useEffect } from 'react';
import { UMKM } from '../types/umkm';
import { kategoriList } from '../data/mockData';
import { Save, X } from 'lucide-react';

interface FormUMKMProps {
  initialData?: UMKM | null;
  onSubmit: (data: UMKM) => void;
  onCancel: () => void;
}

const FormUMKM: React.FC<FormUMKMProps> = ({ initialData, onSubmit, onCancel }) => {
  const getInitialFormData = (): UMKM => {
    if (initialData) return initialData;
    return {
      id: '',
      namaUsaha: '',
      pemilik: '',
      kategori: kategoriList[1],
      deskripsi: '',
      alamat: '',
      kelurahan: '',
      kecamatan: '',
      kotaKabupaten: '',
      provinsi: '',
      noTelepon: '',
      email: '',
      tahunBerdiri: new Date().getFullYear(),
      jumlahKaryawan: 0,
      modalUsaha: 0,
      omzetBulanan: 0,
      legalitas: [],
      produkLayanan: '',
      tanggalDaftar: new Date().toISOString().split('T')[0],
      status: 'Aktif',
    };
  };

  const [formData, setFormData] = useState<UMKM>(getInitialFormData());

  useEffect(() => {
    setFormData(getInitialFormData());
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    let processedValue: string | number = value;
    if (type === 'number') {
      processedValue = value === '' ? 0 : parseFloat(value);
    }
    
    setFormData((prev) => ({ ...prev, [name]: processedValue }));
  };

  const handleLegalitasChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      const newLegalitas = checked
        ? [...prev.legalitas, value]
        : prev.legalitas.filter((item) => item !== value);
      return { ...prev, legalitas: newLegalitas };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  const legalitasOptions = ['NIB', 'NPWP', 'SIUP', 'PIRT', 'Sertifikat Halal'];

  const renderInputField = (label: string, name: keyof UMKM, type = 'text', required = true) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={formData[name] as string | number}
        onChange={handleChange}
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
      />
    </div>
  );

  return (
    <div className="space-y-6">
       <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {initialData ? 'Edit Data UMKM' : 'Tambah UMKM Baru'}
        </h2>
        <p className="text-gray-600">
          {initialData ? 'Perbarui informasi UMKM di bawah ini.' : 'Lengkapi formulir untuk mendaftarkan UMKM baru.'}
        </p>
      </div>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderInputField('Nama Usaha', 'namaUsaha')}
          {renderInputField('Nama Pemilik', 'pemilik')}
        </div>
        
        <div>
          <label htmlFor="deskripsi" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Usaha</label>
          <textarea
            id="deskripsi"
            name="deskripsi"
            value={formData.deskripsi}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="kategori" className="block text-sm font-medium text-gray-700 mb-1">Kategori Usaha</label>
            <select
              id="kategori"
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              {kategoriList.filter(k => k !== 'Semua Kategori').map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          {renderInputField('Tahun Berdiri', 'tahunBerdiri', 'number')}
        </div>

        <hr/>
        <h3 className="text-lg font-semibold text-gray-800">Detail Alamat</h3>
        {renderInputField('Alamat Lengkap', 'alamat')}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {renderInputField('Kelurahan', 'kelurahan')}
            {renderInputField('Kecamatan', 'kecamatan')}
            {renderInputField('Kota/Kabupaten', 'kotaKabupaten')}
            {renderInputField('Provinsi', 'provinsi')}
        </div>

        <hr/>
        <h3 className="text-lg font-semibold text-gray-800">Kontak & Finansial</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderInputField('No. Telepon', 'noTelepon')}
          {renderInputField('Email', 'email', 'email', false)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {renderInputField('Jumlah Karyawan', 'jumlahKaryawan', 'number')}
          {renderInputField('Modal Usaha (Rp)', 'modalUsaha', 'number')}
          {renderInputField('Omzet Bulanan (Rp)', 'omzetBulanan', 'number')}
        </div>

        <hr/>
        <h3 className="text-lg font-semibold text-gray-800">Lain-lain</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Legalitas Usaha</label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {legalitasOptions.map(option => (
              <label key={option} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  value={option}
                  checked={formData.legalitas.includes(option)}
                  onChange={handleLegalitasChange}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="produkLayanan" className="block text-sm font-medium text-gray-700 mb-1">Produk/Layanan Unggulan</label>
          <textarea
            id="produkLayanan"
            name="produkLayanan"
            value={formData.produkLayanan}
            onChange={handleChange}
            rows={2}
            placeholder="Contoh: Nasi Goreng Spesial, Cuci Cepat 1 Jam, dll."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="flex justify-end items-center gap-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <X size={18} />
            Batal
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            <Save size={18} />
            {initialData ? 'Simpan Perubahan' : 'Simpan Data'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormUMKM;
