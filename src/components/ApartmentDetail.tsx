import { Apartment } from '../data/apartments';

interface Props {
  apartment: Apartment;
  onBack: () => void;
  onEdit: (apartment: Apartment) => void;
  onDelete: (id: string) => void;
}

export default function ApartmentDetail({ apartment, onBack, onEdit, onDelete }: Props) {
  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <button
        onClick={onBack}
        style={{ background: 'none', border: 'none', color: '#0066cc', fontWeight: 'bold', marginBottom: '20px', cursor: 'pointer' }}
      >
        ← Volver a la lista
      </button>

      {apartment.imageUrl && (
        <img
          src={apartment.imageUrl}
          alt={apartment.title}
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '24px' }}
        />
      )}

      <h2 style={{ margin: '0 0 12px', fontSize: '2rem' }}>{apartment.title}</h2>
      <p style={{ color: '#555', marginBottom: '20px' }}>{apartment.location}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div>
          <strong>Precio:</strong><br />{apartment.price} €
        </div>
        <div>
          <strong>Habitaciones:</strong><br />{apartment.rooms}
        </div>
        <div>
          <strong>Baños:</strong><br />{apartment.bathrooms}
        </div>
        <div>
          <strong>Superficie:</strong><br />{apartment.surface} m²
        </div>
      </div>

      {apartment.description && <p style={{ marginBottom: '24px', lineHeight: '1.6' }}>{apartment.description}</p>}

      <div style={{ display: 'flex', gap: '16px' }}>
        <button
          onClick={() => onEdit(apartment)}
          style={{ padding: '10px 20px', backgroundColor: '#f59e0b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(apartment.id)}
          style={{ padding: '10px 20px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}