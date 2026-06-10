import './StarField.css';

type Star = {
  id: number;
  left: number;
  top: number;
  size: number;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
  twinkleDuration: number;
  twinkleDelay: number;
  tone: 'emerald' | 'sapphire' | 'ice';
};

const STARS: Star[] = Array.from({ length: 48 }, (_, id) => ({
  id,
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: 1 + Math.random() * 2,
  driftX: (Math.random() - 0.5) * 80,
  driftY: -30 - Math.random() * 70,
  duration: 14 + Math.random() * 18,
  delay: Math.random() * 12,
  twinkleDuration: 2.5 + Math.random() * 3.5,
  twinkleDelay: Math.random() * 6,
  tone: (['emerald', 'sapphire', 'ice'] as const)[id % 3],
}));

function StarField() {
  return (
    <div className="starfield" aria-hidden="true">
      {STARS.map((star) => (
        <span
          key={star.id}
          className={`star star--${star.tone}`}
          style={
            {
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              '--drift-x': `${star.driftX}px`,
              '--drift-y': `${star.driftY}px`,
              '--float-duration': `${star.duration}s`,
              '--float-delay': `${star.delay}s`,
              '--twinkle-duration': `${star.twinkleDuration}s`,
              '--twinkle-delay': `${star.twinkleDelay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default StarField;
