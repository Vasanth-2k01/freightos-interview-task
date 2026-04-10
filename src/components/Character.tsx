import React, { memo } from 'react';
import type { Character as CharacterType } from '../types';

interface CharacterProps {
  character: CharacterType;
}

const Character: React.FC<CharacterProps> = memo(({ character }) => {
  const statusClass = `status-badge status-${character.status.toLowerCase()}`;

  return (
    <div className="character-card">
      <div className="image-container">
        <img src={character.image} alt={character.name} loading="lazy" />
        <div className={statusClass}>
          {character.status}
        </div>
      </div>
      <div className="character-details">
        <h3>{character.name}</h3>
        <p className="species">{character.species}</p>
        <div className="location">
          <span className="label">Last known location:</span>
          <span className="value">{character.location.name}</span>
        </div>
      </div>
    </div>
  );
});

export default Character;
