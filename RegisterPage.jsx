import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import BottomNavBar from '../components/BottomNavBar/BottomNavBar';
import TripCard from '../components/TripCard/TripCard';
import FAB from '../components/FAB/FAB';
import './DashboardPage.css';

const DUMMY_TRIPS = [
  { id: 1, name: 'ניו יורק 2025', dates: '12–18 אוג׳ 2025', spots: 14, emoji: '🗽', gradient: 'linear-gradient(135deg,#3498DB,#2980B9)' },
  { id: 2, name: 'פריז, עיר האהבה', dates: '3–7 ספט׳ 2025', spots: 9, emoji: '🗼', gradient: 'linear-gradient(135deg,#E67E22,#CA6F1E)' },
  { id: 3, name: 'טוקיו החולם', dates: '20–28 אוק׳ 2025', spots: 18, emoji: '⛩️', gradient: 'linear-gradient(135deg,#E74C3C,#C0392B)' },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  return (
    <div>
      <Navbar title="הטיולים שלי" />
      <div className="page-container">
        <div className="dashboard-greeting">
          <h2>היי עומר 👋</h2>
          <p>לאן הפעם?</p>
        </div>
        <div className="dashboard-section">
          <h3 className="section-title">הטיולים שלי</h3>
          <div className="trips-list">
            {DUMMY_TRIPS.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </div>
      </div>
      <FAB onClick={() => navigate('/trip/new')} label="טיול חדש" />
      <BottomNavBar />
    </div>
  );
}
