import React from 'react';
import { Card, Badge } from 'react-bootstrap';

const cardStyle = {
  width: '20rem',
  margin: '1rem',
  border: 'none',
  borderRadius: '16px',
  overflow: 'hidden',
  boxShadow: '0 12px 28px rgba(0,0,0,0.25)'
};

const mediaContainerStyle = {
  position: 'relative',
  height: '360px'
};

const imageStyle = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'top'
};

const gradientStyle = {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(115deg, #4B2CFF 0%, rgba(255,0,90,0.8) 55%, rgba(0,0,0,0.0) 85%)'
};

const accentStyle = {
  position: 'absolute',
  top: '-40px',
  right: '-60px',
  width: '220px',
  height: '220px',
  background: 'radial-gradient(circle at 30% 30%, #FFD700 0%, #FF7A00 60%, rgba(0,0,0,0) 65%)',
  transform: 'rotate(25deg)',
  opacity: 0.85
};

const numberStyle = {
  position: 'absolute',
  top: '12px',
  left: '14px',
  fontSize: '2.6rem',
  fontWeight: 900,
  color: '#fff',
  textShadow: '0 4px 16px rgba(0,0,0,0.45)'
};

const bodyStyle = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  padding: '1rem 1rem 1.25rem 1rem',
  color: '#fff'
};

const nameStyle = {
  fontSize: '1.35rem',
  fontWeight: 800,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  textShadow: '0 3px 12px rgba(0,0,0,0.5)'
};

const metaRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  marginTop: '0.4rem'
};

const detailsStyle = {
  marginTop: '0.5rem',
  fontSize: '0.92rem',
  opacity: 0.95
};

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  return (
    <Card style={cardStyle}>
      <div style={mediaContainerStyle}>
        <img src={imageUrl} alt={name} style={imageStyle} />
        <div style={gradientStyle} />
        <div style={accentStyle} />
        <div style={numberStyle}>{jerseyNumber}</div>
        <div style={bodyStyle}>
          <div style={nameStyle}>{name}</div>
          <div style={metaRowStyle}>
            <Badge bg="light" text="dark">{team}</Badge>
            <Badge bg="dark">{nationality}</Badge>
          </div>
          <div style={detailsStyle}>Age: {age}</div>
        </div>
      </div>
    </Card>
  );
};

Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Free Agent',
  nationality: 'Unknown',
  jerseyNumber: 0,
  age: 18,
  imageUrl: 'https://via.placeholder.com/300x260?text=Player'
};

export default Player;