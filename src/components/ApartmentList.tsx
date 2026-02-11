import { Apartment } from '../data/apartments';
import ApartmentCard from './ApartmentCard';

interface Props {
  apartments: Apartment[];
  onSelect: (id: string) => void;
}

export default function ApartmentList({ apartments, onSelect }: Props) {
  if (apartments.length === 0) {
    return <p style={{ textAlign: 'center', color: '#6c757d', padding: '40px 0' }}>No hay apartamentos disponibles.</p>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
      {apartments.map(apartment => (
        <ApartmentCard 
          key={apartment.id} 
          apartment={apartment} 
          onClick={() => onSelect(apartment.id)} 
        />
      ))}
    </div>
  );
}