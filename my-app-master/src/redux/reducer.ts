import React from "react";
import {
  PLAY_SONG,
  PAUSE_SONG,
  NEXT_SONG,
  PREV_SONG,
  SET_VOLUME,
  SET_CURRENT_TIME,
  SET_SONG,
  SET_DURATION,
  SET_PLAYLIST,
  TOGGLE_SHUFFLE,
  TOGGLE_REPEAT,
  SET_QUEUE,
  SHOW_QUEUE,
  HIDE_QUEUE,
} from "./actions";

interface PlayerState {
  currentSong: any;
  playlist: any[];
  queue: any[];
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isShuffled: boolean;
  repeatMode: 'off' | 'all' | 'one';
  showQueue: boolean;
}

const initialPlayerState: PlayerState = {
  currentSong: null,
  playlist: [],
  queue: [],
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  isShuffled: false,
  repeatMode: 'off',
  showQueue: false,
};

const shuffleArray = (array: any[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const playerReducer = (state = initialPlayerState, action: any): PlayerState => {
  switch (action.type) {
    case PLAY_SONG:
      return { ...state, isPlaying: true };
    case PAUSE_SONG:
      return { ...state, isPlaying: false };
    case NEXT_SONG:
      if (state.playlist.length === 0) return state;
      const currentIndex = state.playlist.findIndex(song => song.id === state.currentSong?.id);
      if (currentIndex === -1) return state;
      
      if (state.repeatMode === 'one') {
        return state;
      }
      
      let nextIndex = currentIndex + 1;
      if (nextIndex >= state.playlist.length) {
        if (state.repeatMode === 'all') {
          nextIndex = 0;
        } else {
          return { ...state, isPlaying: false };
        }
      }
      return { ...state, currentSong: state.playlist[nextIndex], currentTime: 0 };
    case PREV_SONG:
      if (state.playlist.length === 0) return state;
      const currentIdx = state.playlist.findIndex(song => song.id === state.currentSong?.id);
      if (currentIdx === -1) return state;
      
      let prevIndex = currentIdx - 1;
      if (prevIndex < 0) {
        if (state.repeatMode === 'all') {
          prevIndex = state.playlist.length - 1;
        } else {
          return { ...state, currentTime: 0 };
        }
      }
      return { ...state, currentSong: state.playlist[prevIndex], currentTime: 0 };
    case SET_VOLUME:
      return { ...state, volume: action.payload };
    case SET_CURRENT_TIME:
      return { ...state, currentTime: action.payload };
    case SET_SONG:
      return { ...state, currentSong: action.payload, currentTime: 0 };
    case SET_DURATION:
      return { ...state, duration: action.payload };
    case SET_PLAYLIST:
      return { ...state, playlist: action.payload };
    case TOGGLE_SHUFFLE:
      const newShuffled = !state.isShuffled;
      let newPlaylist = state.playlist;
      if (newShuffled) {
        newPlaylist = shuffleArray(state.playlist);
      }
      return { ...state, isShuffled: newShuffled, playlist: newPlaylist };
    case TOGGLE_REPEAT:
      const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
      const currentModeIndex = modes.indexOf(state.repeatMode);
      const nextMode = modes[(currentModeIndex + 1) % modes.length];
      return { ...state, repeatMode: nextMode };
    case SET_QUEUE:
      return { ...state, queue: action.payload };
    case SHOW_QUEUE:
      return { ...state, showQueue: true };
    case HIDE_QUEUE:
      return { ...state, showQueue: false };
    default:
      return state;
  }
};
