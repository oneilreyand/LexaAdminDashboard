const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
  authInitialized: false,
  justLoggedIn: false,
  userDetails: null,
  userDetailsLoading: false,
  userDetailsError: null,
  userDetailsLoaded: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'LOGIN_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
        justLoggedIn: true,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
        isAuthenticated: false,
        user: null,
        token: null,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        error: null,
        authInitialized: true,
      };
    case 'REGISTER_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case 'REGISTER_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case 'INIT_AUTH_SUCCESS':
      return {
        ...state,
        isAuthenticated: !!action.payload.token,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
        authInitialized: true,
      };
    case 'GET_USER_BY_ID_REQUEST':
      return {
        ...state,
        userDetailsLoading: true,
        userDetailsError: null,
      };
    case 'GET_USER_BY_ID_SUCCESS':
      return {
        ...state,
        userDetailsLoading: false,
        userDetails: action.payload,
        userDetailsError: null,
        userDetailsLoaded: true,
      };
    case 'ERROR_GET_USER_BY_ID':
      return {
        ...state,
        userDetailsLoading: false,
        userDetailsError: action.payload,
      };
    case 'UPDATE_USER_BY_ID_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'UPDATE_USER_BY_ID_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload, // Update the user in state
        error: null,
      };
    case 'ERROR_UPDATE_USER_BY_ID':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'UPDATE_PROFILE_BY_ID_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'UPDATE_PROFILE_BY_ID_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload, // Update the user in state
        error: null,
      };
    case 'ERROR_UPDATE_PROFILE_BY_ID':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default authReducer;
