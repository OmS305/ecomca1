const CONFETTI_COLORS = ['#d4af37', '#0f766e', '#dc2626', '#1d4ed8', '#7c3aed', '#f59e0b'];

const ConfettiBurst = ({ active = false }) => {
  if (!active) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 22 }).map((_, index) => {
        const size = 8 + (index % 4) * 2;
        const left = 6 + (index * 4.1) % 88;
        const delay = `${(index % 6) * 80}ms`;
        const duration = `${1800 + (index % 5) * 220}ms`;

        return (
          <span
            key={index}
            className="crm-confetti-piece"
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size * 0.6}px`,
              backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
              animationDelay: delay,
              animationDuration: duration,
            }}
          />
        );
      })}
    </div>
  );
};

export default ConfettiBurst;
