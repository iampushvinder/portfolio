import { useState } from 'react';

const useTiltStyle = () => {
  const [style, setStyle] = useState({});

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) * 2 - 1) * 9;
    const rotateX = ((y / rect.height) * -2 + 1) * 9;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`,
    });
  };

  const onLeave = () => setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)' });

  return { style, onMove, onLeave };
};

export default useTiltStyle;
