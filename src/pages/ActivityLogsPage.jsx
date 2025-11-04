import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyActivityLogs } from "../store/action/activityLogActions";
import Spinner from "../components/atoms/Spinner";
import NoContent from "../components/atoms/NoContent";
import Table from "../components/atoms/Table";
import { formatTimeAgo } from "../utils/utils";

const ActivityLogsPage = () => {
  const dispatch = useDispatch();
  const didFetch = useRef(false);
  const { activityLogs, loading, error } = useSelector(state => state.activityLogs);

  useEffect(() => {
    if (didFetch.current) return; // mencegah fetch ulang
    didFetch.current = true;

    dispatch(getMyActivityLogs());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 dark:text-red-400">{error}</p>
      </div>
    );
  }

  if (!activityLogs || activityLogs.length === 0) {
    return (
      <div className="space-y-8 p-6 max-w-6xl mx-auto">
        <NoContent
          title="No Activity Logs"
          description="You don't have any activity logs yet."
        />
      </div>
    );
  }

  const columns = [
    {
      key: 'action',
      label: 'Action',
      render: (value) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
          {value || 'UNKNOWN'}
        </span>
      ),
    },
    {
      key: 'description',
      label: 'Description',
      render: (value) => (
        <div className="max-w-xs truncate" title={value}>
          {value || 'Activity logged'}
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created At',
      render: (value) => (
        <div className="text-right">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {value ? formatTimeAgo(value) : 'Date not available'}
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500">
            {value ? new Date(value).toLocaleString() : ''}
          </div>
        </div>
      ),
    },
    {
      key: 'metadata',
      label: 'Metadata',
      render: (value) => (
        value && Object.keys(value).length > 0 ? (
          <div className="max-w-xs">
            <pre className="text-xs bg-gray-100 dark:bg-gray-600 p-1 rounded overflow-hidden text-ellipsis whitespace-nowrap" title={JSON.stringify(value, null, 2)}>
              {JSON.stringify(value, null, 2)}
            </pre>
          </div>
        ) : '-'
      ),
    },
  ];

  return (
    <div className="space-y-8 p-6 max-w-6xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Activity Logs
        </h2>

        <Table
          data={activityLogs}
          columns={columns}
          pagination={true}
          pageSize={10}
          striped={true}
          hover={true}
          responsive={true}
        />
      </div>
    </div>
  );
};

export default ActivityLogsPage;
