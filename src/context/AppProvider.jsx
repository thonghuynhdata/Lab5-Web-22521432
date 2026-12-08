import React,{createContext,useContext,useReducer,useEffect} from 'react';
import {appReducer,initialState} from './reducer.js';
export const AppStateContext=createContext(null),AppDispatchContext=createContext(null);
export const useAppState=()=>useContext(AppStateContext),useAppDispatch=()=>useContext(AppDispatchContext);
export function AppProvider({children}){const [state,dispatch]=useReducer(appReducer,initialState);useEffect(()=>{document.documentElement.dataset.theme=state.theme},[state.theme]);return <AppStateContext.Provider value={state}><AppDispatchContext.Provider value={dispatch}>{children}</AppDispatchContext.Provider></AppStateContext.Provider>}
