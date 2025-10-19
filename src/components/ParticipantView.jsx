import React, { useEffect, useRef } from 'react';
import { useParticipant } from '@videosdk.live/react-sdk';

const ParticipantView = ({ participantId, isRelayed = false }) => {
  const { 
    webcamStream, 
    micStream, 
    webcamOn, 
    micOn, 
    displayName, 
    isLocal,
    connectionQuality
  } = useParticipant(participantId);
  
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && webcamOn && webcamStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(webcamStream.track);
      videoRef.current.srcObject = mediaStream;
      videoRef.current.play().catch((e) => console.error('Video play error:', e));
    } else if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [webcamStream, webcamOn]);

  useEffect(() => {
    if (audioRef.current && micOn && micStream) {
      const mediaStream = new MediaStream();
      mediaStream.addTrack(micStream.track);
      audioRef.current.srcObject = mediaStream;
      audioRef.current.play().catch((e) => console.error('Audio play error:', e));
    } else if (audioRef.current) {
      audioRef.current.srcObject = null;
    }
  }, [micStream, micOn]);

  return (
    <div 
      style={{ 
        border: `2px solid ${isRelayed ? '#2196f3' : '#dee2e6'}`, 
        borderRadius: '8px',
        padding: '15px', 
        width: '320px',
        backgroundColor: isRelayed ? '#e3f2fd' : '#ffffff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'relative'
      }}
    >
      {/* Header with participant info */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '10px'
      }}>
        <div>
          <p style={{ 
            margin: '0', 
            fontWeight: 'bold', 
            color: '#495057',
            fontSize: '14px'
          }}>
            {displayName || 'Unknown User'}
            {isLocal && <span style={{ color: '#007bff' }}> (You)</span>}
          </p>
          {isRelayed && (
            <span style={{ 
              fontSize: '12px', 
              color: '#1976d2',
              backgroundColor: '#bbdefb',
              padding: '2px 6px',
              borderRadius: '4px'
            }}>
              🔄 Relayed
            </span>
          )}
        </div>
        
        {/* Connection quality indicator */}
        {connectionQuality && (
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: connectionQuality === 'excellent' ? '#28a745' : 
                           connectionQuality === 'good' ? '#ffc107' : 
                           connectionQuality === 'poor' ? '#fd7e14' : '#dc3545',
            marginLeft: '10px'
          }} title={`Connection: ${connectionQuality}`}></div>
        )}
      </div>

      {/* Media status */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '10px',
        fontSize: '12px'
      }}>
        <span style={{ 
          color: webcamOn ? '#28a745' : '#dc3545',
          fontWeight: 'bold'
        }}>
          📹 {webcamOn ? 'ON' : 'OFF'}
        </span>
        <span style={{ 
          color: micOn ? '#28a745' : '#dc3545',
          fontWeight: 'bold'
        }}>
          🎤 {micOn ? 'ON' : 'OFF'}
        </span>
      </div>

      {/* Video element */}
      {webcamOn && (
        <video 
          ref={videoRef} 
          autoPlay 
          muted={isLocal} 
          style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover',
            borderRadius: '4px',
            backgroundColor: '#f8f9fa'
          }} 
        />
      )}
      
      {/* Placeholder when no video */}
      {!webcamOn && (
        <div style={{
          width: '100%',
          height: '180px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#6c757d',
          fontSize: '14px'
        }}>
          📹 Camera Off
        </div>
      )}

      {/* Audio element (hidden) */}
      <audio ref={audioRef} autoPlay muted={isLocal} />
    </div>
  );
};

export default ParticipantView;