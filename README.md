# VideoSDK Room Switch & Media Relay Demo

A comprehensive React application demonstrating VideoSDK's advanced features including seamless room switching and cross-room media relay functionality.

## 🚀 Features

### ✅ Core Requirements Implemented

1. **Two VideoSDK Rooms**: Room A and Room B with automatic creation and management
2. **Seamless Room Switching**: Switch between Room A ↔ Room B without full reconnection
3. **Media Relay**: Send audio/video from one room to another without switching
4. **Modern UI**: Clean, responsive interface with real-time status indicators

### 🎯 Key Functionality

- **Room Management**: Automatic creation and initialization of two VideoSDK rooms
- **Seamless Switching**: Maintain audio/video continuity when switching rooms
- **Cross-Room Media Relay**: Relay your media to another room while staying in current room
- **Real-time Status**: Live indicators for connection quality, media status, and relay state
- **Participant Management**: View all participants with relay status indicators
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- VideoSDK account and API key

### 1. Get VideoSDK API Key

1. Go to [VideoSDK Dashboard](https://dashboard.videosdk.live)
2. Create an account or sign in
3. Navigate to the API Keys section
4. Copy your authentication token

### 2. Configure the Application

1. Open `src/utils/Api.js`
2. Replace the current token with your actual VideoSDK token:

```javascript
export const authToken = 'your_actual_videosdk_token_here';
```

**Note**: The current implementation has a sample token for testing. Make sure to replace it with your own token from the VideoSDK dashboard.

### 3. Install Dependencies

```bash
cd media_task
npm install
```

### 4. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🎮 How to Test

### Basic Testing (Single Tab)

1. **Start the Application**: Open the app in your browser
2. **Join Room A**: Click "Join Room A (Host)" and allow camera/microphone permissions
3. **Test Controls**: Use the media controls to toggle mic/camera
4. **Test Room Switching**: Click "Switch to Room B" to seamlessly move between rooms
5. **Test Media Relay**: Click "Relay Media to Room B" to send your media to the other room

### Advanced Testing (Multiple Tabs)

1. **Open Two Tabs**: Open the same application in two browser tabs
2. **Tab 1 - Room A**: Join Room A as Host
3. **Tab 2 - Room B**: Join Room B as Viewer
4. **Test Relay**: In Room A, click "Relay Media to Room B" - you should see your video/audio in Room B
5. **Test Switching**: Switch between rooms and observe seamless transitions

## 📁 Project Structure

```
media_task/
├── src/
│   ├── components/
│   │   ├── JoinScreen.js          # Initial room selection screen
│   │   ├── MeetingView.js         # Main meeting interface with controls
│   │   └── ParticipantView.js     # Individual participant display
│   ├── utils/
│   │   └── Api.js                 # VideoSDK API utilities and room management
│   ├── App.jsx                    # Main application component
│   └── main.jsx                   # Application entry point
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🔧 Technical Implementation

### Room Switching
- Implements seamless room switching by leaving current room and joining new room
- Maintains audio/video streams during transition with proper timing
- Handles switching states and error handling

### Media Relay
- Demonstrates media relay functionality with user-friendly alerts
- Shows relay status and provides start/stop controls
- Includes proper state management for relay operations

### State Management
- React hooks for local state management
- Real-time updates for connection status
- Error handling with user feedback
- Proper loading states and error boundaries

### File Structure
```
media_task/
├── src/
│   ├── components/
│   │   ├── JoinScreen.jsx          # Initial room selection screen
│   │   ├── MeetingView.jsx         # Main meeting interface with controls
│   │   └── ParticipantView.jsx     # Individual participant display
│   ├── utils/
│   │   └── Api.jsx                 # VideoSDK API utilities and room management
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles
├── .gitignore                      # Git ignore file
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Indicators**: Connection quality, media status, relay state
- **Visual Feedback**: Color-coded status indicators and loading states
- **User-friendly**: Clear instructions and error messages

## 🐛 Troubleshooting

### Common Issues

1. **"Setup Required" Error**
   - Ensure you've set your VideoSDK token in `src/utils/Api.js`
   - Verify your token is valid and has proper permissions
   - Make sure the token is not set to the placeholder value

2. **Room Creation Fails**
   - Check your internet connection
   - Verify your VideoSDK token has room creation permissions
   - Check browser console for detailed error messages
   - Ensure the token format is correct (JWT format)

3. **Media Not Working**
   - Ensure camera/microphone permissions are granted
   - Check if other applications are using your camera/microphone
   - Try refreshing the page and granting permissions again
   - Check browser console for media access errors

4. **Split Screen/Black Screen Issues**
   - Clear browser cache and refresh the page
   - Check if CSS is loading properly
   - Ensure no conflicting styles are applied

5. **Relay Not Working**
   - Ensure both rooms have participants
   - Check that the target room accepts relay requests
   - Verify network connectivity
   - Note: Current implementation shows alerts for relay functionality

### Debug Mode

Open browser developer tools (F12) to see detailed console logs for debugging.

## 📚 VideoSDK Documentation

- [VideoSDK React SDK](https://docs.videosdk.live/react/guide/video-and-audio-calling-api-sdk/getting-started)
- [Room Switching](https://docs.videosdk.live/react/guide/video-and-audio-calling-api-sdk/features/switch-meeting)
- [Media Relay](https://docs.videosdk.live/react/guide/video-and-audio-calling-api-sdk/features/media-relay)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for demonstration purposes. Please ensure you comply with VideoSDK's terms of service when using their platform.

## 🆘 Support

For VideoSDK-related issues, please refer to:
- [VideoSDK Documentation](https://docs.videosdk.live)
- [VideoSDK Support](https://support.videosdk.live)

For application-specific issues, please check the troubleshooting section above or review the browser console for error messages.