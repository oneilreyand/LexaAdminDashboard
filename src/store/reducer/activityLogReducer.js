const initialState = {
  activityLogs: [],
  loading: false,
  error: null,
  loaded: false,
};

const activityLogReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'GET_MY_ACTIVITY_LOGS_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'GET_MY_ACTIVITY_LOGS_SUCCESS':
      return {
        ...state,
        loading: false,
        activityLogs: action.payload,
        error: null,
        loaded: true,
      };
    case 'GET_MY_ACTIVITY_LOGS_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default activityLogReducer;
