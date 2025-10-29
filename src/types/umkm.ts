export interface UMKM {
  id: string;
  namaUsaha: string;
  pemilik: string;
  kategori: string;
  deskripsi: string;
  alamat: string;
  kelurahan: string;
  kecamatan: string;
  kotaKabupaten: string;
  provinsi: string;
  noTelepon: string;
  email: string;
  tahunBerdiri: number;
  jumlahKaryawan: number;
  modalUsaha: number;
  omzetBulanan: number;
  legalitas: string[];
  produkLayanan: string;
  tanggalDaftar: string;
  status: 'Aktif' | 'Tidak Aktif';
}

export interface UMKMStats {
  totalUMKM: number;
  totalAktif: number;
  totalKaryawan: number;
  totalOmzetBulanan: number;
}
