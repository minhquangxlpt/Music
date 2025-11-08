# TODO: Add Bottom Music Player Component

## Steps to Complete

1. **Update Redux Store for Music Player**
   - Add player slice to `src/redux/reducer.ts` with state: currentSong, playlist, isPlaying, volume, currentTime, duration.
   - Add actions in `src/redux/actions.ts`: play, pause, next, prev, setVolume, setCurrentTime, setSong.

2. **Create MusicPlayer Component**
   - Create `src/component/MusicPlayer/index.tsx` with UI for controls (play/pause, next/prev, volume slider, progress bar).
   - Include display for current song info (title, artist, album art).
   - Use styled-components for styling, position fixed at bottom.

3. **Integrate MusicPlayer into Layout**
   - Update `src/navigation/RootNaviagation.tsx` to include MusicPlayer outside the Layout, visible on all pages except auth routes.

4. **Add Audio Handling**
   - Use HTML5 Audio API in the component for playback.
   - Handle events like onTimeUpdate, onEnded for progress and auto-next.

5. **Test Integration**
   - Run the app and test player controls.
   - Ensure it works with Redux state.

6. **Optional: Install Dependencies**
   - If needed, install react-audio-player or similar via npm.

## Progress Tracking
- [ ] Step 1: Update Redux
- [ ] Step 2: Create Component
- [ ] Step 3: Integrate Layout
- [ ] Step 4: Add Audio Handling
- [ ] Step 5: Test
- [ ] Step 6: Dependencies if needed
