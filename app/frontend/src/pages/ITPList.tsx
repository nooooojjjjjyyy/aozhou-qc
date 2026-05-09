import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Select, message, Space, Tag, Descriptions, Card, Checkbox, Collapse, Divider } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { itpAPI, masterAPI, usersAPI } from '../api/client';
import { cylinderTypes, inspectionGroups } from '../data/itpCylinderData';
import { structuralTypes, structuralGroups } from '../data/itpStructuralData';

const ITPList: React.FC = () => {
  const [itps, setItps] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [components, setComponents] = useState<any[]>([]);
  const [form] = Form.useForm();
  const [itemForm] = Form.useForm();

  // Cylinder ITP state
  const [itpType, setItpType] = useState<'cylinder' | 'structural'>('cylinder');
  const [selectedCylTypes, setSelectedCylTypes] = useState<string[]>([]);

  // Switch dataset based on type
  const types = itpType === 'cylinder' ? cylinderTypes : structuralTypes;
  const groups = itpType === 'cylinder' ? inspectionGroups : structuralGroups;

  const load = async () => {
    setLoading(true);
    try { const res = await itpAPI.list(); setItps(res.data); } catch (e) { console.error(e); }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const openCreate = async () => {
    try { const r = await usersAPI.list(); setUsers(r.data); } catch (e) {}
    setModalOpen(true);
    setSelectedCylTypes([]);
  };

  // Get relevant groups based on selected component types
  const relevantGroups = useMemo(() => {
    if (selectedCylTypes.length === 0) return [];
    const ctField = types[0]; // component_type
    const selectedIndices: number[] = [];
    selectedCylTypes.forEach(sel => {
      const idx = ctField.items.findIndex(i => i.value === sel);
      if (idx >= 0) selectedIndices.push(idx);
    });

    const groupLabels = new Set<string>();
    selectedIndices.forEach(idx => {
      const compType = types[idx + 1];
      if (compType && compType.groups) {
        compType.groups.forEach(g => groupLabels.add(g.label));
      }
    });

    return groups.filter(ig => {
      for (const gl of groupLabels) {
        if (ig.label.includes(gl.split(' - ')[0]) || gl.includes(ig.label.split(' - ')[0])) {
          return true;
        }
        const igPrefix = ig.label.split(' - ')[0].trim();
        const glPrefix = gl.split(' - ')[0].trim();
        if (igPrefix && glPrefix && (igPrefix === glPrefix || igPrefix.includes(glPrefix) || glPrefix.includes(igPrefix))) {
          return true;
        }
      }
      return false;
    });
  }, [selectedCylTypes, itpType]);

  // Track selected checkpoints per group: { [groupField]: string[] }
  const [selectedCheckpoints, setSelectedCheckpoints] = useState<Record<string, string[]>>({});

  const handleCreate = async (values: any) => {
    try {
      // Create ITP first
      const itpRes = await itpAPI.create({ project_name: values.project_name, inspector_id: values.inspector_id, description: values.description });
      const itpId = itpRes.data.id;

      // Add items for each group that has selected checkpoints
      for (const ig of relevantGroups) {
        const cps = selectedCheckpoints[ig.field];
        if (cps && cps.length > 0) {
          await itpAPI.addItem(itpId, {
            component_id: 1,
            process_route_id: 1,
            selected_step_ids: cps,
            qty: cps.length,
          });
        }
      }

      message.success('ITP 创建成功，已添加 ' + Object.values(selectedCheckpoints).filter(c => c.length > 0).length + ' 个检验组');
      setModalOpen(false);
      form.resetFields();
      setSelectedCylTypes([]);
      setSelectedCheckpoints({});
      load();
    } catch (e: any) { message.error('创建失败: ' + (e.response?.data?.detail || e.message)); }
  };

  const viewDetail = async (itp: any) => {
    const res = await itpAPI.get(itp.id);
    setSelected(res.data);
    setDetailOpen(true);
    const compRes = await masterAPI.components();
    setComponents(compRes.data);
  };

  const addItem = async (values: any) => {
    await itpAPI.addItem(selected.id, { ...values, selected_step_ids: values.selected_step_ids || [] });
    message.success('工件添加成功');
    itemForm.resetFields();
    const res = await itpAPI.get(selected.id);
    setSelected(res.data);
  };

  const statusColor: Record<string, string> = { draft: 'default', active: 'processing', closed: 'success' };
  const statusText: Record<string, string> = { draft: '草稿', active: '进行中', closed: '已关闭' };

  // Get component_type items (field 0)
  const cylTypeOptions = types[0]?.items || [];
  const typeLabel = itpType === 'cylinder' ? '油缸 Cylinder' : '结构件 Structural';

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>新建 ITP</Button>
      </Space>

      <Table dataSource={itps} rowKey="id" loading={loading}
        onRow={(r) => ({ onClick: () => viewDetail(r), style: { cursor: 'pointer' } })}
        columns={[
          { title: 'QA/QC 序号', dataIndex: 'qa_qc_no' },
          { title: '项目名', dataIndex: 'project_name' },
          { title: '状态', dataIndex: 'status', render: (s: string) => <Tag color={statusColor[s]}>{statusText[s]}</Tag> },
          { title: '创建时间', dataIndex: 'created_at', render: (d: string) => new Date(d).toLocaleDateString() },
        ]}
      />

      {/* Create ITP Modal */}
      <Modal title={`新建 ITP — ${typeLabel}`} open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()} width={900}
        bodyStyle={{ maxHeight: '65vh', overflow: 'auto' }}>
        <Form form={form} onFinish={handleCreate} layout="vertical">
          <Form.Item label="ITP 类型">
            <Select value={itpType} onChange={(v) => { setItpType(v); setSelectedCylTypes([]); setSelectedCheckpoints({}); }}
              options={[
                { label: '油缸 Cylinder（液压支架立柱/平衡油缸/抬底油缸等）', value: 'cylinder' },
                { label: '结构件 Structural（顶梁/底座/掩护梁/连接杆等）', value: 'structural' },
              ]} />
          </Form.Item>
          <Form.Item name="project_name" label="项目名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="inspector_id" label="监理 Inspector" rules={[{ required: true }]}>
            <Select showSearch optionFilterProp="label"
              options={users.map(u => ({ label: u.display_name || u.username, value: u.id }))} />
          </Form.Item>
          <Form.Item name="description" label="描述"><Input.TextArea rows={2} /></Form.Item>

          <Divider>油缸类型与检验项选择</Divider>

          <Form.Item label="工件 Component（油缸类型）">
            <Select mode="multiple" showSearch optionFilterProp="label"
              placeholder="选择油缸类型，自动匹配检验组"
              options={cylTypeOptions.map(i => ({ label: i.label, value: i.value, key: i.value }))}
              value={selectedCylTypes}
              onChange={(vals) => setSelectedCylTypes(vals)}
            />
          </Form.Item>

          {selectedCylTypes.length > 0 && (
            <Card size="small" title={`匹配的检验组 — ${relevantGroups.length} 组`}>
              <Collapse size="small" items={relevantGroups.map(ig => ({
                key: ig.field,
                label: `${ig.label} (${ig.checkpoints.length} 项) — 已选 ${(selectedCheckpoints[ig.field] || []).length}`,
                children: (
                  <Checkbox.Group
                    value={selectedCheckpoints[ig.field] || []}
                    onChange={(vals) => setSelectedCheckpoints(prev => ({ ...prev, [ig.field]: vals as string[] }))}
                    style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
                  >
                    {ig.checkpoints.map(cp => (
                      <Checkbox key={cp.value} value={cp.value}>{cp.label}</Checkbox>
                    ))}
                  </Checkbox.Group>
                ),
              }))} />
            </Card>
          )}
        </Form>
      </Modal>

      {/* Detail Modal */}
      <Modal title="ITP 详情" open={detailOpen} onCancel={() => setDetailOpen(false)} width={700} footer={null}>
        {selected && (
          <>
            <Descriptions column={2} size="small" bordered>
              <Descriptions.Item label="QA/QC">{selected.qa_qc_no}</Descriptions.Item>
              <Descriptions.Item label="状态"><Tag color={statusColor[selected.status]}>{statusText[selected.status]}</Tag></Descriptions.Item>
              <Descriptions.Item label="项目名">{selected.project_name}</Descriptions.Item>
              <Descriptions.Item label="描述">{selected.description || '-'}</Descriptions.Item>
            </Descriptions>
            <Card title="检验项" size="small" style={{ marginTop: 16 }}>
              {selected.items?.length > 0 ? (
                <Collapse size="small" items={selected.items.map((item: any, idx: number) => {
                  let stepIds: string[] = [];
                  try { stepIds = JSON.parse(item.selected_step_ids); } catch { stepIds = [item.selected_step_ids]; }
                  return {
                    key: String(item.id),
                    label: `检验组 #${idx + 1} (${stepIds.length} 项)`,
                    children: stepIds.map((s: string, i: number) => (
                      <Tag key={i} style={{ margin: 2 }}>{s}</Tag>
                    )),
                  };
                })} />
              ) : (
                <p style={{ color: '#999' }}>暂无检验项。新建 ITP 时选择油缸类型和检验点即可自动添加。</p>
              )}
            </Card>
          </>
        )}
      </Modal>
    </div>
  );
};

export default ITPList;
