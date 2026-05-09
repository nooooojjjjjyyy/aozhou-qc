import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, message, Space, Tag, Switch, Radio, Tabs, Divider, Card } from 'antd';
import { PlusOutlined, DeleteOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { jobLogAPI, masterAPI, itpAPI, workshopAPI, usersAPI } from '../api/client';
import dayjs from 'dayjs';

const { TextArea } = Input;

const JobLogList: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [form] = Form.useForm();
  const [itps, setItps] = useState<any[]>([]);
  const [itpItems, setItpItems] = useState<any[]>([]);
  const [steps, setSteps] = useState<any[]>([]);
  const [workshops, setWorkshops] = useState<any[]>([]);
  const [inspectors, setInspectors] = useState<any[]>([]);

  useEffect(() => { load(); loadWorkshops(); loadUsers(); }, []);

  const load = async () => {
    setLoading(true);
    try { const res = await jobLogAPI.list(); setLogs(res.data); } catch (e) { console.error(e); }
    setLoading(false);
  };

  const loadWorkshops = async () => {
    try { const r = await workshopAPI.list(); setWorkshops(r.data); } catch (e) { console.error(e); }
  };

  const loadUsers = async () => {
    try { const r = await usersAPI.list(); setInspectors(r.data); } catch (e) { console.error(e); }
  };

  const openCreate = async () => {
    const [itpR] = await Promise.all([itpAPI.list()]);
    setItps(itpR.data);
    form.resetFields();
    setItpItems([]);
    setSteps([]);
    setModalOpen(true);
  };

  const onItpChange = async (itpId: number) => {
    const res = await itpAPI.get(itpId);
    setItpItems(res.data.items || []);
    if (res.data.items?.length > 0) {
      const firstItem = res.data.items[0];
      // Load checkpoints from ITP item's selected_step_ids
      let stepIds: string[] = [];
      try { stepIds = JSON.parse(firstItem.selected_step_ids); } catch { stepIds = [firstItem.selected_step_ids]; }
      setSteps(stepIds.map((s: string, i: number) => ({ id: i, name_zh: s, code: '' })));
      form.setFieldsValue({
        inspection_desc: res.data.description,
        itp_item_id: firstItem.id,
      });
    }
  };

  const onItpItemChange = async (itemId: number) => {
    const item = itpItems.find(i => i.id === itemId);
    if (item) {
      let stepIds: string[] = [];
      try { stepIds = JSON.parse(item.selected_step_ids); } catch { stepIds = [item.selected_step_ids]; }
      setSteps(stepIds.map((s: string, i: number) => ({ id: i, name_zh: s, code: '' })));
    }
  };

  const handleCreate = async (values: any) => {
    try {
      // Build checkpoint results from selected steps
      const qcResults: Record<string, string> = {};
      if (values.steps && values.steps.length > 0) {
        values.steps.forEach((s: number) => {
          const step = steps.find(st => st.id === s);
          if (step) qcResults[step.name_zh] = 'pass';
        });
      }

      const payload: any = {
        itp_id: values.itp_id,
        itp_item_id: values.itp_item_id,
        log_date: values.log_date.format('YYYY-MM-DD'),
        inspector_id: values.inspector_id || 1,
        workshop_id: values.workshop_id || null,
        part_number: values.part_number || null,
        traceability_number: values.traceability_number || null,
        inspection_desc: values.inspection_desc || null,
        inspection_desc_en: values.inspection_desc_en || null,
        recommendation: values.recommendation || null,
        recommendation_en: values.recommendation_en || null,
        approval_status: values.approval_status || 'pending',
        rectification_result: values.rectification_result || null,
        is_welding_inspection: values.is_welding_inspection || false,
        nl_review_required: values.nl_review_required || false,
        qc_values: JSON.stringify(qcResults),
        steps: [],  // No process steps for Yida-style checkpoints
        assembly_ids: (values.assembly_ids || []).filter((a: any) => a.assembly_id),
      };
      await jobLogAPI.create(payload);
      message.success('工作记录创建成功');
      setModalOpen(false);
      form.resetFields();
      load();
    } catch (e: any) {
      message.error('创建失败: ' + (e.response?.data?.detail || e.message));
    }
  };

  const showDetail = (log: any) => {
    setSelectedLog(log);
    setDetailOpen(true);
  };

  const resultColor: Record<string, string> = { pass: 'success', fail: 'error', pending: 'processing' };
  const approvalColor: Record<string, string> = { pending: 'default', approved: 'success', rejected: 'error' };
  const approvalLabel: Record<string, string> = { pending: '待审批', approved: '已通过', rejected: '已驳回' };

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>新建工作记录</Button>
      </Space>
      <Table dataSource={logs} rowKey="id" loading={loading}
        columns={[
          { title: '日期', dataIndex: 'log_date', width: 110 },
          { title: 'QA/QC号', dataIndex: 'itp_id' },
          { title: '公件号', dataIndex: 'part_number', width: 120 },
          { title: '结果', dataIndex: 'overall_result', render: (r: string) => <Tag color={resultColor[r]}>{r}</Tag> },
          { title: '审批', dataIndex: 'approval_status', render: (s: string) => <Tag color={approvalColor[s]}>{approvalLabel[s]}</Tag> },
          { title: '备注', dataIndex: 'remark', ellipsis: true },
          { title: '创建时间', dataIndex: 'created_at', render: (d: string) => new Date(d).toLocaleString(), width: 160 },
          { title: '操作', render: (_, r) => <Button size="small" onClick={() => showDetail(r)}>详情</Button>, width: 80 },
        ]}
      />

      {/* Create Modal */}
      <Modal title="新建工作记录" open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()} width={800}
        bodyStyle={{ maxHeight: '70vh', overflow: 'auto' }}>
        <Form form={form} onFinish={handleCreate} layout="vertical" initialValues={{ is_welding_inspection: false, nl_review_required: false, approval_status: 'pending' }}>
          <Card size="small" title="基本信息" style={{ marginBottom: 12 }}>
            <Form.Item name="itp_id" label="ITP (QA/QC号)" rules={[{ required: true }]}>
              <Select showSearch optionFilterProp="label"
                options={itps.map(i => ({ label: i.qa_qc_no + ' - ' + i.project_name, value: i.id, key: i.id }))}
                onChange={onItpChange} />
            </Form.Item>
            <Form.Item name="itp_item_id" label="ITP 项目" rules={[{ required: true }]}>
              <Select showSearch optionFilterProp="label"
                options={itpItems.map(i => ({ label: `Item #${i.id} - Qty:${i.qty}`, value: i.id, key: i.id }))}
                onChange={onItpItemChange} />
            </Form.Item>
            <Form.Item name="inspection_desc" label="ITP 描述">
              <TextArea rows={2} />
            </Form.Item>
          </Card>

          <Card size="small" title="检验信息" style={{ marginBottom: 12 }}>
            <Form.Item name="inspector_id" label="监理 Inspector" rules={[{ required: true }]}>
              <Select showSearch optionFilterProp="label"
                options={inspectors.map(u => ({ label: u.display_name || u.username, value: u.id, key: u.id }))} />
            </Form.Item>
            <Form.Item name="log_date" label="检测时间" rules={[{ required: true }]}>
              <DatePicker style={{ width: '100%' }} defaultValue={dayjs()} />
            </Form.Item>
            <Form.Item name="workshop_id" label="车间 Workshop">
              <Select allowClear showSearch optionFilterProp="label"
                options={workshops.map(w => ({ label: w.name, value: w.id, key: w.id }))} />
            </Form.Item>
            <Form.Item name="part_number" label="公件号 Part #">
              <Input />
            </Form.Item>
            <Form.Item name="traceability_number" label="跟踪号 Traceability #">
              <Input />
            </Form.Item>
          </Card>

          <Card size="small" title="检测内容" style={{ marginBottom: 12 }}>
            <Form.Item name="steps" label="工序">
              <Select mode="multiple" options={steps.map(s => ({ label: `${s.code} ${s.name_zh}`, value: s.id }))} />
            </Form.Item>
            <Form.Item name="inspection_desc_en" label="检测叙述 (英文)">
              <TextArea rows={2} />
            </Form.Item>
            <Form.Item name="recommendation" label="建议 Recommendation">
              <TextArea rows={2} />
            </Form.Item>
            <Form.Item name="recommendation_en" label="建议 (英文)">
              <TextArea rows={2} />
            </Form.Item>
          </Card>

          <Card size="small" title="结果与审批" style={{ marginBottom: 12 }}>
            <Form.Item name="approval_status" label="审批状态">
              <Radio.Group>
                <Radio.Button value="pending">待审批</Radio.Button>
                <Radio.Button value="approved">已通过</Radio.Button>
                <Radio.Button value="rejected">已驳回</Radio.Button>
              </Radio.Group>
            </Form.Item>
            <Form.Item name="rectification_result" label="整改结果">
              <Select allowClear options={[
                { label: '无需整改', value: 'none' },
                { label: '已整改', value: 'rectified' },
                { label: '未整改', value: 'unrectified' },
                { label: '整改中', value: 'in_progress' },
              ]} />
            </Form.Item>
            <Form.Item name="is_welding_inspection" label="焊接过程检查" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item name="nl_review_required" label="NL审查后复审" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Card>

          <Card size="small" title="组装编号" style={{ marginBottom: 12 }}>
            <Form.List name="assembly_ids">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...rest }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                      <Form.Item {...rest} name={[name, 'assembly_id']} rules={[{ required: true, message: '请输入编号' }]}>
                        <Input placeholder="组装编号" style={{ width: 150 }} />
                      </Form.Item>
                      <Form.Item {...rest} name={[name, 'component_name']}>
                        <Input placeholder="组件名称" style={{ width: 150 }} />
                      </Form.Item>
                      <Form.Item {...rest} name={[name, 'note']}>
                        <Input placeholder="备注" style={{ width: 150 }} />
                      </Form.Item>
                      <MinusCircleOutlined onClick={() => remove(name)} />
                    </Space>
                  ))}
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>添加组装编号</Button>
                </>
              )}
            </Form.List>
          </Card>
        </Form>
      </Modal>

      {/* Detail Modal */}
      <Modal title="工作记录详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={700}>
        {selectedLog && (
          <div>
            <p><b>QA/QC号:</b> {selectedLog.itp_id}</p>
            <p><b>日期:</b> {selectedLog.log_date}</p>
            <p><b>公件号:</b> {selectedLog.part_number || '-'}</p>
            <p><b>跟踪号:</b> {selectedLog.traceability_number || '-'}</p>
            <p><b>结果:</b> <Tag color={resultColor[selectedLog.overall_result]}>{selectedLog.overall_result}</Tag></p>
            <p><b>审批:</b> <Tag color={approvalColor[selectedLog.approval_status]}>{approvalLabel[selectedLog.approval_status]}</Tag></p>
            <p><b>检测叙述:</b> {selectedLog.inspection_desc || '-'}</p>
            <p><b>建议:</b> {selectedLog.recommendation || '-'}</p>
            {selectedLog.assembly_ids?.length > 0 && (
              <>
                <Divider>组装编号</Divider>
                {selectedLog.assembly_ids.map((a: any) => (
                  <Tag key={a.id}>{a.assembly_id}{a.component_name ? ` (${a.component_name})` : ''}</Tag>
                ))}
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default JobLogList;
