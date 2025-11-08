import React, { useRef, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import styled from "styled-components";
import {
  FaPlay,
  FaPause,
  FaStepBackward,
  FaStepForward,
  FaVolumeUp,
  FaVolumeDown,
  FaVolumeMute,
  FaRandom,
  FaRedo,
  FaList,
  FaTimes,
} from "react-icons/fa";
import { RootState } from "../../redux/store";
import {
  playSong,
  pauseSong,
  nextSong,
  prevSong,
  setVolume,
  setCurrentTime,
  setDuration,
  toggleShuffle,
  toggleRepeat,
  showQueue,
  hideQueue,
  setSong,
} from "../../redux/actions";

const MusicPlayer: React.FC = () => {
  const dispatch = useDispatch();
  const {
    currentSong,
    playlist,
    isPlaying,
    volume,
    currentTime,
    duration,
    isShuffled,
    repeatMode,
    showQueue: isQueueVisible,
  } = useSelector((state: RootState) => state.player);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isVolumeVisible, setIsVolumeVisible] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(0.7);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current && currentSong) {
      // Support multiple song data formats
      const audioUrl = currentSong.url || currentSong.audioUrl || currentSong.src || "";
      audioRef.current.src = audioUrl;
    }
  }, [currentSong]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      dispatch(setCurrentTime(audioRef.current.currentTime));
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      dispatch(setDuration(audioRef.current.duration));
    }
  };

  const handleEnded = () => {
    if (repeatMode === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      dispatch(nextSong());
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      dispatch(setCurrentTime(time));
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    dispatch(setVolume(vol));
  };

  const handleMuteToggle = () => {
    if (volume > 0) {
      setPreviousVolume(volume);
      dispatch(setVolume(0));
    } else {
      dispatch(setVolume(previousVolume || 0.7));
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleQueueItemClick = (song: any) => {
    dispatch(setSong(song));
    dispatch(playSong());
  };

  // Always show the player, even if no song is selected
  // if (!currentSong) {
  //   return null;
  // }

  return (
    <>
      <PlayerContainer>
        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
        />
        
        {/* Left Section - Song Info */}
        <SongInfo>
          <AlbumArt
            src={
              currentSong?.albumArt ||
              currentSong?.image ||
              currentSong?.thumbnail ||
              currentSong?.src ||
              "/default-album.png"
            }
            alt={currentSong?.title || currentSong?.nameSong || "Album Art"}
          />
          <SongDetails>
            <SongTitle>{currentSong?.title || currentSong?.nameSong || "Chưa chọn bài hát"}</SongTitle>
            <ArtistName>{currentSong?.artist || currentSong?.artistName || currentSong?.nameSinger || "Chọn bài hát để phát"}</ArtistName>
          </SongDetails>
        </SongInfo>

        {/* Center Section - Controls */}
        <ControlsSection>
          <ControlButtons>
            <ControlButton
              onClick={() => dispatch(toggleShuffle())}
              active={isShuffled}
              title="Phát ngẫu nhiên"
            >
              <FaRandom />
            </ControlButton>
            <ControlButton
              onClick={() => dispatch(prevSong())}
              title="Bài trước"
              disabled={playlist.length === 0}
            >
              <FaStepBackward />
            </ControlButton>
            <PlayPauseButton
              onClick={() => dispatch(isPlaying ? pauseSong() : playSong())}
              title={isPlaying ? "Tạm dừng" : "Phát"}
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
            </PlayPauseButton>
            <ControlButton
              onClick={() => dispatch(nextSong())}
              title="Bài tiếp"
              disabled={playlist.length === 0}
            >
              <FaStepForward />
            </ControlButton>
            <ControlButton
              onClick={() => dispatch(toggleRepeat())}
              active={repeatMode !== 'off'}
              title={
                repeatMode === 'one' ? 'Lặp lại một bài' :
                repeatMode === 'all' ? 'Lặp lại tất cả' : 'Lặp lại'
              }
            >
              <FaRedo />
              {repeatMode === 'one' && <RepeatOneBadge>1</RepeatOneBadge>}
            </ControlButton>
          </ControlButtons>
          
          <ProgressContainer>
            <TimeDisplay>{formatTime(currentTime)}</TimeDisplay>
            <ProgressBarWrapper>
              <ProgressBar
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleProgressChange}
              />
            </ProgressBarWrapper>
            <TimeDisplay>{formatTime(duration)}</TimeDisplay>
          </ProgressContainer>
        </ControlsSection>

        {/* Right Section - Volume & Queue */}
        <RightSection>
          <VolumeContainer
            onMouseEnter={() => setIsVolumeVisible(true)}
            onMouseLeave={() => setIsVolumeVisible(false)}
          >
            <VolumeButton onClick={handleMuteToggle} title="Âm lượng">
              {volume === 0 ? (
                <FaVolumeMute />
              ) : volume < 0.5 ? (
                <FaVolumeDown />
              ) : (
                <FaVolumeUp />
              )}
            </VolumeButton>
            {isVolumeVisible && (
              <VolumeSliderWrapper>
                <VolumeBar
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                />
                <VolumePercentage>{Math.round(volume * 100)}%</VolumePercentage>
              </VolumeSliderWrapper>
            )}
          </VolumeContainer>
          
          <QueueButton
            onClick={() => dispatch(isQueueVisible ? hideQueue() : showQueue())}
            active={isQueueVisible}
            title="Danh sách phát"
          >
            <FaList />
          </QueueButton>
        </RightSection>
      </PlayerContainer>

      {/* Queue Panel */}
      {isQueueVisible && (
        <QueuePanel>
          <QueueHeader>
            <QueueTitle>Danh sách phát ({playlist.length})</QueueTitle>
            <CloseButton onClick={() => dispatch(hideQueue())}>
              <FaTimes />
            </CloseButton>
          </QueueHeader>
          <QueueList>
            {playlist.length === 0 ? (
              <EmptyQueue>Danh sách phát trống</EmptyQueue>
            ) : (
              playlist.map((song, index) => (
                <QueueItem
                  key={song.id || index}
                  active={currentSong?.id === song.id}
                  onClick={() => handleQueueItemClick(song)}
                >
                  <QueueItemImage
                    src={
                      song.albumArt || 
                      song.image || 
                      song.thumbnail || 
                      song.src || 
                      "/default-album.png"
                    }
                    alt={song.title || song.nameSong || "Album Art"}
                  />
                  <QueueItemInfo>
                    <QueueItemTitle>{song.title || song.nameSong || "Bài hát không có tên"}</QueueItemTitle>
                    <QueueItemArtist>{song.artist || song.artistName || song.nameSinger || "Nghệ sĩ"}</QueueItemArtist>
                  </QueueItemInfo>
                  {currentSong?.id === song.id && isPlaying && (
                    <PlayingIndicator>♪</PlayingIndicator>
                  )}
                </QueueItem>
              ))
            )}
          </QueueList>
        </QueuePanel>
      )}
    </>
  );
};

// Styled Components
const PlayerContainer = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(180deg, #1a1a1a 0%, #0f0f0f 100%);
  color: white;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  min-height: 80px;

  @media (max-width: 768px) {
    padding: 8px 12px;
    flex-wrap: wrap;
    min-height: auto;
  }
`;

const SongInfo = styled.div`
  display: flex;
  align-items: center;
  flex: 0 0 30%;
  min-width: 200px;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    margin-bottom: 8px;
    min-width: auto;
  }
`;

const AlbumArt = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 8px;
  margin-right: 12px;
  object-fit: cover;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
`;

const SongDetails = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
`;

const SongTitle = styled.div`
  font-weight: 600;
  font-size: 14px;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
`;

const ArtistName = styled.div`
  font-size: 12px;
  color: #b3b3b3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ControlsSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  max-width: 600px;
  margin: 0 20px;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    margin: 8px 0;
    max-width: 100%;
  }
`;

const ControlButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 8px;
`;

const ControlButton = styled.button<{ active?: boolean; disabled?: boolean }>`
  background: none;
  border: none;
  color: ${props => props.active ? '#1db954' : props.disabled ? '#535353' : '#b3b3b3'};
  font-size: 16px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  position: relative;

  &:hover:not(:disabled) {
    color: #1db954;
    transform: scale(1.1);
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }
`;

const PlayPauseButton = styled.button`
  background: #ffffff;
  border: none;
  color: #000000;
  font-size: 20px;
  cursor: pointer;
  padding: 12px;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);

  &:hover {
    transform: scale(1.1);
    background: #1db954;
    color: white;
  }

  &:active {
    transform: scale(0.95);
  }
`;

const RepeatOneBadge = styled.span`
  position: absolute;
  top: -2px;
  right: -2px;
  font-size: 8px;
  background: #1db954;
  color: white;
  border-radius: 50%;
  width: 12px;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

const ProgressContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 12px;
`;

const TimeDisplay = styled.span`
  font-size: 11px;
  color: #b3b3b3;
  min-width: 40px;
  text-align: center;
  font-variant-numeric: tabular-nums;
`;

const ProgressBarWrapper = styled.div`
  flex: 1;
  position: relative;
`;

const ProgressBar = styled.input`
  width: 100%;
  -webkit-appearance: none;
  height: 4px;
  background: #535353;
  outline: none;
  border-radius: 2px;
  cursor: pointer;
  transition: height 0.2s ease;

  &:hover {
    height: 6px;
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ffffff;
    cursor: pointer;
    transition: all 0.2s ease;
    opacity: 0;
  }

  &:hover::-webkit-slider-thumb {
    opacity: 1;
  }

  &::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ffffff;
    cursor: pointer;
    border: none;
    transition: all 0.2s ease;
    opacity: 0;
  }

  &:hover::-moz-range-thumb {
    opacity: 1;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 0 0 auto;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    justify-content: flex-end;
  }
`;

const VolumeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
`;

const VolumeButton = styled.button`
  background: none;
  border: none;
  color: #b3b3b3;
  font-size: 16px;
  cursor: pointer;
  padding: 8px;
  transition: all 0.2s ease;

  &:hover {
    color: #1db954;
    transform: scale(1.1);
  }
`;

const VolumeSliderWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #282828;
  padding: 8px 12px;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
`;

const VolumeBar = styled.input`
  width: 100px;
  -webkit-appearance: none;
  height: 4px;
  background: #535353;
  outline: none;
  border-radius: 2px;
  cursor: pointer;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #1db954;
    cursor: pointer;
  }

  &::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #1db954;
    cursor: pointer;
    border: none;
  }
`;

const VolumePercentage = styled.span`
  font-size: 11px;
  color: #b3b3b3;
  min-width: 35px;
  text-align: right;
`;

const QueueButton = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  color: ${props => props.active ? '#1db954' : '#b3b3b3'};
  font-size: 16px;
  cursor: pointer;
  padding: 8px;
  transition: all 0.2s ease;

  &:hover {
    color: #1db954;
    transform: scale(1.1);
  }
`;

const QueuePanel = styled.div`
  position: fixed;
  bottom: 80px;
  right: 24px;
  width: 400px;
  max-height: 500px;
  background: #181818;
  border-radius: 8px;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 768px) {
    width: calc(100% - 48px);
    right: 24px;
    left: 24px;
    max-height: 400px;
  }
`;

const QueueHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const QueueTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #b3b3b3;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
  transition: all 0.2s ease;

  &:hover {
    color: #ffffff;
  }
`;

const QueueList = styled.div`
  overflow-y: auto;
  flex: 1;
  
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #121212;
  }

  &::-webkit-scrollbar-thumb {
    background: #535353;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #727272;
  }
`;

const QueueItem = styled.div<{ active?: boolean }>`
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${props => props.active ? 'rgba(29, 185, 84, 0.1)' : 'transparent'};

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const QueueItemImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 4px;
  margin-right: 12px;
  object-fit: cover;
`;

const QueueItemInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const QueueItemTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
`;

const QueueItemArtist = styled.div`
  font-size: 12px;
  color: #b3b3b3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const PlayingIndicator = styled.div`
  color: #1db954;
  font-size: 20px;
  margin-left: 8px;
  animation: pulse 1.5s ease-in-out infinite;
  
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;

const EmptyQueue = styled.div`
  padding: 40px 20px;
  text-align: center;
  color: #b3b3b3;
  font-size: 14px;
`;

export default MusicPlayer;
