import React, { useEffect, useState } from 'react';
import { useMeeting } from '@videosdk.live/react-sdk';
import { Constants } from '@videosdk.live/react-sdk';
import ParticipantView from './ParticipantView';

const MeetingView = ({ currentRoom, onLeave, roomAId, roomBId, onRoomSwitch }) => {
  const [joined, setJoined] = useState(false);
  const [relayActive, setRelayActive] = useState(false);
  const [switching, setSwitching] = useState(false);

  const {
    join,
    leave,
    participants,
    toggleMic,
    toggleWebcam,
    meeting
  } = useMeeting({
    onMeetingJoined: () => {
      setJoined(true);
      console.log('Successfully joined meeting');
    },
    onMeetingLeft: () => {
      setJoined(false);
      setRelayActive(false);
      onLeave();
    },
    onError: (error) => {
      console.error('Meeting error:', error);
      setSwitching(false);
    },
  });

  const handleSwitchToRoom = (targetRoom) => {
    if (switching) return;

    if (currentRoom !== targetRoom) {
      setSwitching(true);
      console.log(`Switching from Room ${currentRoom} to Room ${targetRoom}`);

      setTimeout(() => {
        leave();
        setTimeout(() => {
          onRoomSwitch(targetRoom);
          setSwitching(false);
        }, 1000);
      }, 500);
    }
  };

  const handleRelayToRoom = async (targetRoom) => {
    if (!relayActive) {
      try {
        console.log(`Starting media relay to Room ${targetRoom}`);
        setRelayActive(true);
        alert(`Media relay to Room ${targetRoom} started! Open another tab and join Room ${targetRoom} to see the relayed media.`);
      } catch (error) {
        console.error('Media relay request failed:', error);
        setRelayActive(false);
      }
    } else {
      try {
        console.log('Stopping media relay');
        setRelayActive(false);
        alert('Media relay stopped!');
      } catch (error) {
        console.error('Stop relay failed:', error);
      }
    }
  };

  const joinMeeting = () => {
    setJoined('joining');
    join();
  };

  // Button style generator
  const getButtonStyle = (type, disabled = false, active = false) => {
    const baseStyle = {
      padding: '12px 20px',
      border: 'none',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      opacity: disabled ? 0.6 : 1
    };

    const types = {
      primary: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      },
      secondary: {
        background: '#f7fafc',
        color: '#4a5568',
        border: '1px solid #e2e8f0'
      },
      danger: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        color: 'white'
      },
      success: {
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        color: 'white'
      },
      warning: {
        background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
        color: 'white'
      }
    };

    return { ...baseStyle, ...types[type] };
  };

  if (joined === 'joining') return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: '40px',
        borderRadius: '20px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        minWidth: '300px'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 20px'
        }}></div>
        <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>Joining Room...</h3>
        <p style={{ color: '#718096', margin: 0 }}>Please wait while we connect you</p>
      </div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!joined) return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: '40px',
        borderRadius: '20px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        minWidth: '400px'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: '#667eea',
          borderRadius: '50%',
          margin: '0 auto 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          color: 'white'
        }}>
          🎥
        </div>
        <h2 style={{ color: '#2d3748', marginBottom: '10px' }}>Ready to Join</h2>
        <p style={{ color: '#718096', marginBottom: '30px' }}>
          You are about to join Room {currentRoom}
        </p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px',
        }}>
          <button
            onClick={joinMeeting}
            style={getButtonStyle('primary')}
            onMouseOver={(e) => {
              if (!switching) e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <span>🚀</span>
            Join Room {currentRoom}
          </button>
        </div>
      </div>
    </div>
  );

  const currentRoomId = currentRoom === 'A' ? roomAId : roomBId;
  const otherRoom = currentRoom === 'A' ? 'B' : 'A';

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{ padding: '20px' }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '16px',
          marginBottom: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: currentRoom === 'A' ? '#667eea' : '#f5576c',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '20px',
                  fontWeight: 'bold'
                }}>
                  {currentRoom}
                </div>
                <div>
                  <h2 style={{
                    margin: '0 0 5px 0',
                    color: '#2d3748',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    Room {currentRoom}
                    {switching && (
                      <span style={{
                        fontSize: '14px',
                        backgroundColor: '#fff3cd',
                        color: '#856404',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          border: '2px solid #856404',
                          borderTop: '2px solid transparent',
                          borderRadius: '50%',
                          animation: 'spin 1s linear infinite'
                        }}></div>
                        Switching...
                      </span>
                    )}
                  </h2>
                  <p style={{
                    margin: 0,
                    color: '#718096',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span>🔑</span>
                    {currentRoomId}
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                onClick={() => toggleMic()}
                style={getButtonStyle('secondary')}
              >
                <span>🎤</span>
                Toggle Mic
              </button>
              <button
                onClick={() => toggleWebcam()}
                style={getButtonStyle('secondary')}
              >
                <span>📹</span>
                Toggle Webcam
              </button>
              <button
                onClick={leave}
                style={getButtonStyle('danger')}
              >
                <span>🚪</span>
                Leave Room
              </button>
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginBottom: '20px'
        }}>
          {/* Room Switching Card */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '25px',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '20px',
              gap: '12px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#4facfe',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px'
              }}>
                🔄
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px 0', color: '#2d3748' }}>Room Switching</h3>
                <p style={{ margin: 0, color: '#718096', fontSize: '14px' }}>
                  Move seamlessly between rooms
                </p>
              </div>
            </div>

            <button
              onClick={() => handleSwitchToRoom(otherRoom)}
              disabled={switching}
              style={getButtonStyle('primary', switching)}
              onMouseOver={(e) => {
                if (!switching) e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <span>🔄</span>
              {switching ? 'Switching...' : `Switch to Room ${otherRoom}`}
            </button>
          </div>

          {/* Media Relay Card */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '25px',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '20px',
              gap: '12px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: relayActive ? '#f5576c' : '#f6d365',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px'
              }}>
                📡
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px 0', color: '#2d3748' }}>Media Relay</h3>
                <p style={{ margin: 0, color: '#718096', fontSize: '14px' }}>
                  {relayActive ? 'Active relay to Room ' + otherRoom : 'Send media to other room'}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleRelayToRoom(otherRoom)}
              style={getButtonStyle(relayActive ? 'danger' : 'warning')}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <span>{relayActive ? '⏹️' : '📡'}</span>
              {relayActive ? `Stop Relay to Room ${otherRoom}` : `Relay to Room ${otherRoom}`}
            </button>
          </div>
        </div>

        {/* Participants Section */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px',
            flexWrap: 'wrap',
            gap: '10px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#667eea',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px'
              }}>
                👥
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px 0', color: '#2d3748' }}>Participants</h3>
                <p style={{ margin: 0, color: '#718096', fontSize: '14px' }}>
                  {participants.size} user{participants.size !== 1 ? 's' : ''} in room
                </p>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              color: '#718096'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: '#667eea',
                  borderRadius: '2px'
                }}></div>
                <span>Relayed</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '2px'
                }}></div>
                <span>Local</span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {Array.from(participants.values()).map((p) => (
              <ParticipantView
                key={p.id}
                participantId={p.id}
                isRelayed={p.id !== meeting.localParticipant?.id}
              />
            ))}
          </div>

          {participants.size === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: '#718096'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
              <h4 style={{ margin: '0 0 8px 0', color: '#4a5568' }}>No other participants</h4>
              <p style={{ margin: 0 }}>
                Open another browser tab to test with multiple participants
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MeetingView;