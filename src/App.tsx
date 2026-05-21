import { Layout } from './components/Layout';
import { DataIngestionPage } from './features/upload-source/pages/DataIngestionPage';
import { AnalyticsDashboard } from './features/analytics/pages/AnalyticsDashboard';
import { useAnalyticsData } from './features/analytics/hooks/useAnalyticsData';

export default function App() {
  const { data, isLoading, error, processData, processUrl, resetData } = useAnalyticsData();

  return (
    <Layout>
      {data ? (
        <AnalyticsDashboard data={data} onBack={resetData} />
      ) : (
        <DataIngestionPage 
          onProcessData={processData} 
          onProcessUrl={processUrl}
          isLoading={isLoading} 
          error={error}
        />
      )}
    </Layout>
  );
}
