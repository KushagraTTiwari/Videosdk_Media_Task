import React, { useEffect, useState } from 'react';
import {
  MeetingProvider,
} from '@videosdk.live/react-sdk';
import { initRooms, getRoomId, authToken, validateToken } from './utils/Api';
import JoinScreen from './components/JoinScreen';
import MeetingView from './components/MeetingView';

function App() {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [roomAId, setRoomAId] = useState(null);
  const [roomBId, setRoomBId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!validateToken(authToken)) {
          setError('Please set your VideoSDK auth token in src/utils/Api.js');
          return;
        }
        
        console.log('Initializing VideoSDK rooms...');
        console.log('Using token:', authToken.substring(0, 20) + '...');
        const { roomAId: a, roomBId: b } = await initRooms({ token: authToken });
        setRoomAId(a);
        setRoomBId(b);
        console.log('Rooms initialized successfully:', { roomAId: a, roomBId: b });
      } catch (err) {
        console.error('Failed to initialize rooms:', err);
        setError(`Failed to initialize rooms: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    
    init();
  }, []);

  const handleJoinRoomA = () => {
    console.log('Joining Room A as Host');
    setCurrentRoom('A');
  };

  const handleJoinRoomB = () => {
    console.log('Joining Room B as Viewer');
    setCurrentRoom('B');
  };

  const handleRoomSwitch = (newRoom) => {
    console.log(`Room switched to: ${newRoom}`);
    setCurrentRoom(newRoom);
  };

  const onMeetingLeave = () => {
    console.log('Left meeting');
    setCurrentRoom(null);
  };

  // Loading state
  if (loading) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: '30px', 
          borderRadius: '12px',
          border: '1px solid #dee2e6',
          maxWidth: '400px',
          margin: '0 auto'
        }}>
          <h2 style={{ color: '#495057', marginBottom: '20px' }}>
            Initializing VideoSDK...
          </h2>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #007bff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
          }}></div>
          <p style={{ color: '#6c757d', marginTop: '20px' }}>
            Creating rooms and setting up connections...
          </p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ 
          backgroundColor: '#f8d7da', 
          padding: '30px', 
          borderRadius: '12px',
          border: '1px solid #f5c6cb',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <h2 style={{ color: '#721c24', marginBottom: '20px' }}>
            Setup Required
          </h2>
          <p style={{ color: '#721c24', marginBottom: '20px' }}>
            {error}
          </p>
          <div style={{ 
            backgroundColor: '#fff', 
            padding: '20px', 
            borderRadius: '8px',
            textAlign: 'left',
            marginTop: '20px'
          }}>
            <h4 style={{ color: '#495057', marginBottom: '15px' }}>
              To get started:
            </h4>
            <ol style={{ color: '#495057', lineHeight: '1.6' }}>
              <li>Go to <a href="https://dashboard.videosdk.live" target="_blank" rel="noopener noreferrer">dashboard.videosdk.live</a></li>
              <li>Create an account and get your API key</li>
              <li>Replace <code>YOUR_AUTH_TOKEN_FROM_DASHBOARD</code> in <code>src/utils/Api.js</code> with your actual token</li>
              <li>Refresh this page</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  // Main app - show join screen or meeting view
  return currentRoom ? (
    <MeetingProvider
      config={{
        meetingId: getRoomId(currentRoom),
        micEnabled: true,
        webcamEnabled: true,
        name: currentRoom === 'A' ? 'Host User' : 'Viewer User',
        mode: 'SEND_AND_RECV', // Allow both rooms to send and receive
      }}
      token={authToken}
    >
      <MeetingView
        currentRoom={currentRoom}
        onLeave={onMeetingLeave}
        onRoomSwitch={handleRoomSwitch}
        roomAId={roomAId}
        roomBId={roomBId}
      />
    </MeetingProvider>
  ) : (
    <JoinScreen 
      onJoinRoomA={handleJoinRoomA}
      onJoinRoomB={handleJoinRoomB}
      roomAId={roomAId}
      roomBId={roomBId}
    />
  );
}

export default App;