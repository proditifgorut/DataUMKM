import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DataUMKM from './components/DataUMKM';
import FormUMKM from './components/FormUMKM';
import { UMKM } from './types/umkm';
import { mockUMKM } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [umkmList, setUmkmList] = useState<UMKM[]>(mockUMKM);
  const [editingUMKM, setEditingUMKM] = useState<UMKM | null>(null);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'tambah-umkm') {
      setEditingUMKM(null);
    }
  };

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleFormSubmit = (data: UMKM) => {
    if (editingUMKM) {
      // Update
      setUmkmList(umkmList.map(u => u.id === editingUMKM.id ? { ...data, id: u.id } : u));
    } else {
      // Create
      const newUMKM = { ...data, id: new Date().getTime().toString() };
      setUmkmList([...umkmList, newUMKM]);
    }
    setEditingUMKM(null);
    setActiveTab('data-umkm');
  };

  const handleEdit = (umkm: UMKM) => {
    setEditingUMKM(umkm);
    setActiveTab('tambah-umkm');
  };

  const handleDelete = (id: string) => {
    setUmkmList(umkmList.filter(u => u.id !== id));
  };

  const handleCancelForm = () => {
    setEditingUMKM(null);
    setActiveTab('data-umkm');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard umkmList={umkmList} />;
      case 'data-umkm':
        return <DataUMKM umkmList={umkmList} onEdit={handleEdit} onDelete={handleDelete} />;
      case 'tambah-umkm':
        return <FormUMKM initialData={editingUMKM} onSubmit={handleFormSubmit} onCancel={handleCancelForm} />;
      default:
        return <Dashboard umkmList={umkmList} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        isOpen={sidebarOpen}
        onToggle={handleSidebarToggle}
      />
      <main className="flex-1 p-6 lg:ml-64 transition-all duration-300 ease-in-out">
        <div className="lg:hidden h-12"></div> {/* Spacer for mobile header */}
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
