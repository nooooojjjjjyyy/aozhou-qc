import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, theme } from 'antd';
import {
  DashboardOutlined, TeamOutlined, FileTextOutlined, CheckCircleOutlined,
  FormOutlined, WarningOutlined, SettingOutlined, LogoutOutlined, ThunderboltOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../stores/auth';

const { Header, Sider, Content } = Layout;

const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useAuthStore((s) => s.logout);
  const { token: { colorBgContainer } } = theme.useToken();

  const menuItems = [
    { key: '/', icon: <DashboardOutlined />, label: '工作台' },
    { key: '/itps', icon: <FileTextOutlined />, label: 'ITP 管理' },
    { key: '/job-logs', icon: <FormOutlined />, label: '工作记录' },
    { key: '/punch-list', icon: <WarningOutlined />, label: '待整改清单' },
    { key: '/combine', icon: <CheckCircleOutlined />, label: '合并表' },
    { key: '/welding', icon: <ThunderboltOutlined />, label: '焊接检查' },
    { key: '/master', icon: <SettingOutlined />, label: '主数据维护' },
    { key: '/users', icon: <TeamOutlined />, label: '用户管理' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
        <div style={{ height: 48, margin: 16, color: '#fff', fontSize: collapsed ? 14 : 18, fontWeight: 'bold', textAlign: 'center' }}>
          {collapsed ? 'QC' : 'PRS QC'}
        </div>
        <Menu theme="dark" selectedKeys={[location.pathname]} items={menuItems} onClick={({ key }) => navigate(key)} />
      </Sider>
      <Layout>
        <Header style={{ background: colorBgContainer, padding: '0 24px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Button icon={<LogoutOutlined />} onClick={() => { logout(); navigate('/login'); }}>退出</Button>
        </Header>
        <Content style={{ margin: 16, padding: 24, background: colorBgContainer, borderRadius: 8 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
