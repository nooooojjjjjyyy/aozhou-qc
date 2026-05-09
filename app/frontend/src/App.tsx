import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import LoginPage from './pages/LoginPage';
import AppLayout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import ITPList from './pages/ITPList';
import JobLogList from './pages/JobLogList';
import PunchList from './pages/PunchList';
import CombineTable from './pages/CombineTable';
import WeldingPage from './pages/WeldingPage';
import { MasterDataPage, UserManagement } from './pages/MasterDataPage';
import { useAuthStore } from './stores/auth';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = useAuthStore((s) => s.token);
  return token ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => (
  <ConfigProvider locale={zhCN}>
    <BrowserRouter basename="/aozhou">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="itps" element={<ITPList />} />
          <Route path="job-logs" element={<JobLogList />} />
          <Route path="punch-list" element={<PunchList />} />
          <Route path="combine" element={<CombineTable />} />
          <Route path="welding" element={<WeldingPage />} />
          <Route path="master" element={<MasterDataPage />} />
          <Route path="users" element={<UserManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </ConfigProvider>
);

export default App;
