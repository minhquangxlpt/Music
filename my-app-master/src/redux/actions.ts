import React from "react";

// Music Player Actions
export const PLAY_SONG = 'PLAY_SONG';
export const PAUSE_SONG = 'PAUSE_SONG';
export const NEXT_SONG = 'NEXT_SONG';
export const PREV_SONG = 'PREV_SONG';
export const SET_VOLUME = 'SET_VOLUME';
export const SET_CURRENT_TIME = 'SET_CURRENT_TIME';
export const SET_SONG = 'SET_SONG';
export const SET_DURATION = 'SET_DURATION';
export const SET_PLAYLIST = 'SET_PLAYLIST';
export const TOGGLE_SHUFFLE = 'TOGGLE_SHUFFLE';
export const TOGGLE_REPEAT = 'TOGGLE_REPEAT';
export const SET_QUEUE = 'SET_QUEUE';
export const SHOW_QUEUE = 'SHOW_QUEUE';
export const HIDE_QUEUE = 'HIDE_QUEUE';

export const playSong = () => ({ type: PLAY_SONG });
export const pauseSong = () => ({ type: PAUSE_SONG });
export const nextSong = () => ({ type: NEXT_SONG });
export const prevSong = () => ({ type: PREV_SONG });
export const setVolume = (volume: number) => ({ type: SET_VOLUME, payload: volume });
export const setCurrentTime = (time: number) => ({ type: SET_CURRENT_TIME, payload: time });
export const setSong = (song: any) => ({ type: SET_SONG, payload: song });
export const setDuration = (duration: number) => ({ type: SET_DURATION, payload: duration });
export const setPlaylist = (playlist: any[]) => ({ type: SET_PLAYLIST, payload: playlist });
export const toggleShuffle = () => ({ type: TOGGLE_SHUFFLE });
export const toggleRepeat = () => ({ type: TOGGLE_REPEAT });
export const setQueue = (queue: any[]) => ({ type: SET_QUEUE, payload: queue });
export const showQueue = () => ({ type: SHOW_QUEUE });
export const hideQueue = () => ({ type: HIDE_QUEUE });
