import { activityLogService } from '../../services';

export const getMyActivityLogs = () => {
  return async (dispatch) => {
    dispatch({
      type: 'GET_MY_ACTIVITY_LOGS_REQUEST'
    });

    try {
      const data = await activityLogService.getMyActivityLogs();

      dispatch({
        type: 'GET_MY_ACTIVITY_LOGS_SUCCESS',
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: 'GET_MY_ACTIVITY_LOGS_FAILURE',
        payload: error.message,
      });
    }
  };
};
