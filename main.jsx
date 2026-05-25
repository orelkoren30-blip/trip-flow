.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.navbar-inner {
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  padding: 0 var(--space-2);
  height: 56px;
  gap: var(--space-1);
}

.navbar-logo {
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
}

.navbar-logo-icon { font-size: 20px; }

.navbar-logo-text {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-primary);
}

.navbar-title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-text);
  flex: 1;
  text-align: center;
}

.navbar-back {
  background: none;
  border: none;
  font-size: 22px;
  color: var(--color-primary);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
}

.navbar-spacer { width: 40px; }
