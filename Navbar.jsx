import './FAB.css';

export default function FAB({ onClick, label }) {
  return (
    <button className="fab" onClick={onClick} title={label}>
      <span className="fab-icon">+</span>
    </button>
  );
}
