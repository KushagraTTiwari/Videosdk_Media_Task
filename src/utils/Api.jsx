// IMPORTANT: Replace with your actual VideoSDK token from dashboard.videosdk.live
export const authToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcGlrZXkiOiJkMWJlNDEyMS0wNDM0LTQyNWEtYjU4Zi00NjkzNWY1NDVjYmUiLCJwZXJtaXNzaW9ucyI6WyJhbGxvd19qb2luIl0sImlhdCI6MTc2MDgzNTQwMCwiZXhwIjoxNzYxNDQwMjAwfQ.ZGiH0_A8WnGkbDotVWgc9z0X-GGK190aeCKbKCCkjMU';
let roomAId = null;
let roomBId = null;

export const createRoom = async ({ token, roomName }) => {
  try {
    const res = await fetch(`https://api.videosdk.live/v2/rooms`, {
      method: 'POST',
      headers: {
        authorization: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        mode: 'LIVE'
      }),
    });
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(`Failed to create room: ${res.statusText} - ${errorData.message || res.statusText}`);
    }
    
    const { roomId } = await res.json();
    console.log(`Created ${roomName} room:`, roomId);
    
    if (roomName === 'A') roomAId = roomId;
    if (roomName === 'B') roomBId = roomId;
    
    return roomId;
  } catch (error) {
    console.error(`Error creating room ${roomName}:`, error);
    throw error;
  }
};

export const getRoomId = (roomName) => {
  return roomName === 'A' ? roomAId : roomBId;
};

export const initRooms = async ({ token }) => {
  try {
    console.log('Initializing rooms...');
    
    if (!roomAId) {
      roomAId = await createRoom({ token, roomName: 'A' });
    }
    if (!roomBId) {
      roomBId = await createRoom({ token, roomName: 'B' });
    }
    
    console.log('Rooms initialized:', { roomAId, roomBId });
    return { roomAId, roomBId };
  } catch (error) {
    console.error('Failed to initialize rooms:', error);
    throw error;
  }
};

export const validateToken = (token) => {
  if (!token || token === 'YOUR_AUTH_TOKEN_FROM_DASHBOARD' || token === 'YOUR_AUTH_TOKEN') {
    return false;
  }
  return true;
};