import React, { useEffect, useState } from 'react';
import { Table, Tabs, Button, Modal, Form, Input, InputNumber, message, Space, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { masterAPI, usersAPI, workshopAPI } from '../api/client';

const MasterDataPage: React.FC = () => {
  const [components, setComponents] = useState<any[]>([]);
  const [routes, setRoutes] = useState<any[]>([]);
  const [workshops, setWorkshops] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const [cRes, rRes] = await Promise.all([masterAPI.components(), masterAPI.processRoutes()]);
      setComponents(cRes.data);
      setRoutes(rRes.data);
    })();
    loadWorkshops();
  }, []);

  const loadWorkshops = async () => {
    try { const r = await workshopAPI.list(); setWorkshops(r.data); } catch (e) { console.error(e); }
  };

  return (
    <div>
      <h2>主数据维护</h2>
      <Tabs items={[
        {
          key: 'components', label: '工件目录',
          children: (
            <Table dataSource={components} rowKey="id"
              columns={[
                { title: '编码', dataIndex: 'code' },
                { title: '中文名', dataIndex: 'name_zh' },
                { title: '英文名', dataIndex: 'name_en' },
                { title: '产线', dataIndex: ['product_line', 'name_zh'] },
              ]}
            />
          ),
        },
        {
          key: 'routes', label: '工艺路线',
          children: (
            <Table dataSource={routes} rowKey="id"
              columns={[
                { title: '版本', dataIndex: 'version' },
                { title: '工序数', dataIndex: 'steps', render: (s: any[]) => s.length },
              ]}
            />
          ),
        },
        {
          key: 'workshops', label: '车间管理',
          children: <WorkshopTab workshops={workshops} onReload={loadWorkshops} />,
        },
      ]} />
    </div>
  );
};

const WorkshopTab: React.FC<{ workshops: any[]; onReload: () => void }> = ({ workshops, onReload }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const handleSubmit = async (values: any) => {
    try {
      if (editing) {
        await workshopAPI.update(editing.id, values);
        message.success('更新成功');
      } else {
        await workshopAPI.create(values);
        message.success('创建成功');
      }
      setModalOpen(false);
      form.resetFields();
      setEditing(null);
      onReload();
    } catch (e: any) {
      message.error('操作失败: ' + (e.response?.data?.detail || e.message));
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await workshopAPI.delete(id);
      message.success('删除成功');
      onReload();
    } catch (e: any) {
      message.error('删除失败');
    }
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); form.resetFields(); setModalOpen(true); }}>
          新建车间
        </Button>
      </Space>
      <Table dataSource={workshops} rowKey="id"
        columns={[
          { title: '编号', dataIndex: 'code' },
          { title: '名称', dataIndex: 'name' },
          { title: '描述', dataIndex: 'description' },
          {
            title: '操作', render: (_, r) => (
              <Space>
                <Button size="small" onClick={() => { setEditing(r); form.setFieldsValue(r); setModalOpen(true); }}>编辑</Button>
                <Popconfirm title="确认删除？" onConfirm={() => handleDelete(r.id)}>
                  <Button size="small" danger icon={<DeleteOutlined />}>删除</Button>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />
      <Modal title={editing ? '编辑车间' : '新建车间'} open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item name="code" label="编号" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="name" label="名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  useEffect(() => { usersAPI.list().then(r => setUsers(r.data)); }, []);
  return (
    <div>
      <h2>用户管理</h2>
      <Table dataSource={users} rowKey="id"
        columns={[
          { title: '用户名', dataIndex: 'username' },
          { title: '显示名', dataIndex: 'display_name' },
          { title: '角色', dataIndex: 'role' },
        ]}
      />
    </div>
  );
};

export { MasterDataPage, UserManagement };
