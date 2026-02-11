import { useState, useEffect } from 'react';
import { Apartment } from '../data/apartments';

interface Props {
  apartment: Apartment | null;
  onSave: (apartment: Apartment) => void;
  onCancel: () => void;
}

export default function ApartmentForm({ apartment, onSave, onCancel }: Props) {
  const [formData, setFormData] = useState<Partial<Apartment>>({
    title: '',
    price: 0,
    rooms: 0,
    bathrooms: 0,
    surface: 0,
    location: '',
    description: '',
    imageUrl: '',
    interested: false,
  });

  useEffect(() => {
    if (apartment) {
      setFormData(apartment);
    }
  }, [apartment]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['price', 'rooms', 'bathrooms', 'surface'].includes(name) ? Number(value) || 0 : value,
    }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, interested: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.location) {
      alert('Título y ubicación son obligatorios');
      return;
    }
    onSave(formData as Apartment);
  };

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '32px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ marginTop: 0, fontSize: '1.6rem' }}>
        {apartment ? 'Editar apartamento' : 'Crear nuevo apartamento'}
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label>Título *</label><br />
          <input type="text" name="title" value={formData.title || ''} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label>Precio (€) *</label><br />
            <input type="number" name="price" value={formData.price || ''} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
          </div>
          <div>
            <label>Superficie (m²) *</label><br />
            <input type="number" name="surface" value={formData.surface || ''} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          <div>
            <label>Habitaciones *</label><br />
            <input type="number" name="rooms" value={formData.rooms || ''} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
          </div>
          <div>
            <label>Baños *</label><br />
            <input type="number" name="bathrooms" value={formData.bathrooms || ''} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
          </div>
          <div style={{ paddingTop: '28px' }}>
            <label>
              <input type="checkbox" checked={formData.interested || false} onChange={handleCheckbox} />
              {' '}Interesado
            </label>
          </div>
        </div>

        <div>
          <label>Ubicación *</label><br />
          <input type="text" name="location" value={formData.location || ''} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
        </div>

        <div>
          <label>URL de imagen (opcional)</label><br />
          <input type="url" name="imageUrl" value={formData.imageUrl || ''} onChange={handleChange} style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
        </div>

        <div>
          <label>Descripción</label><br />
          <textarea name="description" value={formData.description || ''} onChange={handleChange} rows={4} style={{ width: '100%', padding: '10px', marginTop: '6px' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '20px' }}>
          <button type="button" onClick={onCancel} style={{ padding: '10px 20px', border: '1px solid #ccc', background: 'white', borderRadius: '6px', cursor: 'pointer' }}>
            Cancelar
          </button>
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}