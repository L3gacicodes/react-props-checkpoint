import React from 'react';
import Player from './Player';
import players from '../players';

const listStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(18rem, 1fr))',
  gap: '1rem',
  padding: '1.5rem'
};

const PlayersList = () => {
  return (
    <div style={listStyle}>
      {players.map((p) => (
        <Player key={p.name} {...p} />
      ))}
    </div>
  );
};

export default PlayersList;