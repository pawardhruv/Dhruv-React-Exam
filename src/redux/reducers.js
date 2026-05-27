import { FETCH_START, FETCH_SUCCESS, FETCH_ERROR, SET_DETAILS, LOGIN_USER, LOGOUT_USER, TOGGLE_FAVORITE } from './actions';

const initialState = {
    movies: [],
    movieDetails: null,
    loading: false,
    error: null,
    user: null,
    favorites: []
};

export const movieReducer = (state = initialState, action) 