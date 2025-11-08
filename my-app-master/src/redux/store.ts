import React from "react";
import { createStore, combineReducers } from "redux";
import { playerReducer } from "./reducer";

const rootReducer = combineReducers({
  player: playerReducer,
});

export const store = createStore(rootReducer);
export type RootState = ReturnType<typeof rootReducer>;
