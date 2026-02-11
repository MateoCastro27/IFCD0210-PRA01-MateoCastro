import { useState } from 'react';
import { initialApartments, Apartment } from './data/apartment.ts';
import ApartmentList from './components/ApartmentList';
import ApartmentDetail from './components/ApartmentDetail';
import ApartmentForm from './components/ApartmentForm';

function App() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingApartment, setEditingApartment] = useState<Apartment | null>(null);

  const selectedApartment = apartments.find(a => a.id === selectedId) || null;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setShowForm(false);
    setEditingApartment(null);
  };

  const handleBack = () => {
    setSelectedId(null);
    setShowForm(false);
    setEditingApartment(null);
  };

  const handleAddNew = () => {
    setEditingApartment(null);
    setShowForm(true);
    setSelectedId(null);
  };

  const handleSave = (apartment: Apartment) => {
    if (editingApartment) {
      setApartments(prev => prev.map(a => a.id === apartment.id ? apartment : a));
    } else {
      const newApartment = {
        ...apartment,
        id: `apt-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setApartments(prev => [...prev, newApartment]);
    }
    handleBack();
  };

  const handleEdit = (apartment: Apartment) => {
    setEditingApartment(apartment);
    setShowForm(true);
    setSelectedId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Seguro que quieres eliminar este apartamento?')) {
      setApartments(prev => prev.filter(a => a.id !== id));
      if (selectedId === id) setSelectedId(null);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <header style={{ backgroundColor: '#0d6efd', color: 'white', padding: '16px 0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem' }}>ApartmentPredictor</h1>
          <button
            onClick={handleAddNew}
            style={{ backgroundColor: 'white', color: '#0d6efd', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            + Añadir apartamento
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
        {showForm ? (
          <ApartmentForm apartment={editingApartment} onSave={handleSave} onCancel={handleBack} />
        ) : selectedApartment ? (
          <ApartmentDetail apartment={selectedApartment} onBack={handleBack} onEdit={handleEdit} onDelete={handleDelete} />
        ) : (
          <ApartmentList apartments={apartments} onSelect={handleSelect} />
        )}
      </main>
    </div>
  );
}

export default App;