import { Apartment } from '../data/apartments';

interface Props {
  apartment: Apartment;
  onClick: () => void;
}

export default function ApartmentCard({ apartment, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: 'grey',
        borderRadius: '16px',
        overflow: 'hidden',
        
        
      }}
      
      
    >
      {apartment.imageUrl && (
        <img
          src={apartment.imageUrl}
          alt={apartment.title}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
      )}
      <div style={{ padding: '20px' }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '1.25rem', fontWeight: 600 }}>{apartment.title}</h3>
        <p style={{ margin: '0 0 12px', color: '#555' }}>{apartment.location}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
          <span>{apartment.rooms} hab · {apartment.bathrooms} baños</span>
          <span style={{ fontWeight: 'bold', color: '#0066cc' }}>{apartment.price} €/mes</span>
        </div>
        {apartment.description && (
          <p style={{ marginTop: '12px', color: '#777', fontSize: '0.9rem' }}>{apartment.description}</p>
        )}
      </div>
    </div>
  );
}