import { useNavigate } from 'react-router-dom';
import './TripCard.css';

export default function TripCard({ trip }) {
  const navigate = useNavigate();
  return (
    <div className="trip-card" onClick={() => navigate(`/trip/${trip.id}/flow`)}>
      <div className="trip-card-image" style={{ background: trip.gradient }}>
        <span className="trip-card-emoji">{trip.emoji}</span>
      </div>
      <div className="trip-card-body">
        <h3 className="trip-card-name">{trip.name}</h3>
        <p className="trip-card-dates">📅 {trip.dates}</p>
        <p className="trip-card-spots">📍 {trip.spots} נקודות עניין</p>
      </div>
      <div className="trip-card-arrow">›</div>
    </div>
  );
}
