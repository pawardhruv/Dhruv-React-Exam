import axios from 'axios';

const API_KEY = 'YOUR_TMDB_API_KEY'; 
const BASE_URL = '';

// Action Types
export const FETCH_START = 'FETCH_START';
export const FETCH_SUCCESS = 'FETCH_SUCCESS';
export const FETCH_ERROR = 'FETCH_ERROR';
export const SET_DETAILS = 'SET_DETAILS';
export const LOGIN_USER = 'LOGIN_USER';
export const LOGOUT_USER = 'LOGOUT_USER';
export const TOGGLE_FAVORITE = 'TOGGLE_FAVORITE';

