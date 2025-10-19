import React from 'react';

const JoinScreen = ({ onJoinRoomA, onJoinRoomB, roomAId, roomBId }) => {
  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        {/* Header */}
        <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          padding: '40px', 
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          marginBottom: '40px',
          textAlign: 'center',
          backdropFilter: 'blur(10px)'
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
          <h1 style={{ 
            color: '#1a202c', 
            marginBottom: '16px',
            fontSize: '2.5rem',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            VideoSDK Room Manager
          </h1>
          <p style={{ 
            color: '#718096', 
            fontSize: '1.2rem',
            marginBottom: '0',
            lineHeight: '1.6'
          }}>
            Experience seamless room switching and cross-room media relay functionality
          </p>
        </div>

        {/* Rooms Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '30px',
          marginBottom: '40px'
        }}>
          {/* Room A */}
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px', 
            borderRadius: '16px',
            boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '120px',
              height: '120px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '50%'
            }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px',
                  fontSize: '20px'
                }}>
                  👨‍💼
                </div>
                <div>
                  <h3 style={{ color: 'white', margin: '0 0 4px 0', fontSize: '1.5rem' }}>Room A</h3>
                  <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>Host Room</p>
                </div>
              </div>
              
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                padding: '15px',
                borderRadius: '12px',
                marginBottom: '20px'
              }}>
                <p style={{ margin: '0 0 10px 0', fontSize: '14px', opacity: 0.9 }}>
                  Join as Host to access room switching and media relay features
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '12px',
                  opacity: 0.8
                }}>
                  <span style={{ marginRight: '8px' }}>🔑</span>
                  ID: {roomAId || 'Loading...'}
                </div>
              </div>
              
              <button 
                onClick={onJoinRoomA}
                style={{ 
                  padding: '16px 24px', 
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white', 
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  width: '100%',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Join Room A (Host)
              </button>
            </div>
          </div>

          {/* Room B */}
          <div style={{ 
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '30px', 
            borderRadius: '16px',
            boxShadow: '0 15px 35px rgba(240, 147, 251, 0.3)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '120px',
              height: '120px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '50%'
            }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px',
                  fontSize: '20px'
                }}>
                  👥
                </div>
                <div>
                  <h3 style={{ color: 'white', margin: '0 0 4px 0', fontSize: '1.5rem' }}>Room B</h3>
                  <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>Viewer Room</p>
                </div>
              </div>
              
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                padding: '15px',
                borderRadius: '12px',
                marginBottom: '20px'
              }}>
                <p style={{ margin: '0 0 10px 0', fontSize: '14px', opacity: 0.9 }}>
                  Join as Viewer to receive relayed media from Room A
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '12px',
                  opacity: 0.8
                }}>
                  <span style={{ marginRight: '8px' }}>🔑</span>
                  ID: {roomBId || 'Loading...'}
                </div>
              </div>
              
              <button 
                onClick={onJoinRoomB}
                style={{ 
                  padding: '16px 24px', 
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white', 
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  width: '100%',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Join Room B (Viewer)
              </button>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          padding: '30px', 
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '25px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#667eea',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px',
              color: 'white',
              fontSize: '18px'
            }}>
              📋
            </div>
            <h3 style={{ color: '#1a202c', margin: 0, fontSize: '1.5rem' }}>How to Test the Demo</h3>
          </div>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {[
              { step: '1', title: 'Join Room A', desc: 'Click "Join Room A" and allow camera/microphone permissions' },
              { step: '2', title: 'Open New Tab', desc: 'Open this same page in another browser tab' },
              { step: '3', title: 'Join Room B', desc: 'In the second tab, click "Join Room B" as viewer' },
              { step: '4', title: 'Test Switching', desc: 'In Room A, click "Switch to Room B" to move between rooms' },
              { step: '5', title: 'Test Media Relay', desc: 'In Room A, click "Relay Media" to send audio/video to Room B' }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                padding: '15px',
                backgroundColor: '#f7fafc',
                borderRadius: '12px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: '#667eea',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '12px',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  flexShrink: 0
                }}>
                  {item.step}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 5px 0', color: '#2d3748', fontSize: '14px' }}>
                    {item.title}
                  </h4>
                  <p style={{ margin: 0, color: '#718096', fontSize: '13px', lineHeight: '1.4' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#ebf8ff',
            borderRadius: '12px',
            border: '1px solid #bee3f8'
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: '20px', marginRight: '10px' }}>💡</span>
              <p style={{ 
                color: '#2b6cb0', 
                fontWeight: '600',
                margin: 0,
                fontSize: '14px'
              }}>
                Tip: Allow camera and microphone permissions for the best experience!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinScreen;