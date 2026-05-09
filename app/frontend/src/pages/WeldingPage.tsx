import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, message, Space, Tag, DatePicker, Row, Col } from 'antd';
import { PlusOutlined, EyeOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { itpAPI, jobLogAPI, masterAPI } from '../api/client';
import api from '../api/client';
import dayjs from 'dayjs';

const WeldingPage: React.FC = () => {
  const [inspections, setInspections] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [form] = Form.useForm();
  
  // For step selection cascade
  const [itps, setItps] = useState<any[]>([]);
  const [jobLogs, setJobLogs] = useState<any[]>([]);
  const [steps, setSteps] = useState<any[]>([]);

  const load = async () => {
    setLoading(true);
    try { 
      const res = await api.get('/welding-inspections');
      setInspections(res.data); 
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { load(); itpAPI.list().then(r => setItps(r.data)); }, []);

  const onItpSelect = async (itpId: number) => {
    setJobLogs([]);
    setSteps([]);
    form.setFieldsValue({ job_log_id: undefined, step_id: undefined });
    try {
      const res = await jobLogAPI.list({ itp_id: itpId });
      setJobLogs(res.data);
    } catch (e) { console.error(e); }
  };

  const onLogSelect = async (logId: number) => {
    setSteps([]);
    form.setFieldsValue({ step_id: undefined });
    try {
      const res = await jobLogAPI.get(logId);
      const weldingSteps = (res.data.steps || []).filter((s: any) => {
        // Try to find step info
        return true; // All steps can have welding inspection
      });
      setSteps(weldingSteps);
    } catch (e) { console.error(e); }
  };

  const handleCreate = async (values: any) => {
    try {
      await api.post(`/job-log-steps/${values.step_id}/welding`, {
        welder_code: values.welder_code || null,
        wps_no: values.wps_no || null,
        electrode_spec: values.electrode_spec || null,
        current_amp: values.current_amp ?? null,
        voltage_v: values.voltage_v ?? null,
        weld_length_mm: values.weld_length_mm ?? null,
        heat_input: values.heat_input ?? null,
        pre_heat_temp: values.pre_heat_temp ?? null,
        post_heat_temp: values.post_heat_temp ?? null,
      });
      message.success('焊接检查记录创建成功');
      setModalOpen(false);
      form.resetFields();
      load();
    } catch (e: any) {
      message.error('创建失败: ' + (e.response?.data?.detail || e.message));
    }
  };

  const showDetail = (record: any) => {
    setSelected(record);
    setDetailOpen(true);
  };

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>
          新建焊接检查
        </Button>
      </Space>

      <Table dataSource={inspections} rowKey="id" loading={loading}
        columns={[
          { title: 'ID', dataIndex: 'id', width: 60 },
          { title: '工序ID', dataIndex: 'job_log_step_id', width: 80 },
          { title: '焊工编号', dataIndex: 'welder_code', width: 100 },
          { title: 'WPS编号', dataIndex: 'wps_no', width: 120 },
          { title: '焊丝规格', dataIndex: 'electrode_spec', ellipsis: true },
          { title: '电流(A)', dataIndex: 'current_amp', width: 90 },
          { title: '电压(V)', dataIndex: 'voltage_v', width: 90 },
          { title: '预热温度', dataIndex: 'pre_heat_temp', width: 90 },
          { title: '后热温度', dataIndex: 'post_heat_temp', width: 90 },
          { title: '热输入', dataIndex: 'heat_input', width: 90 },
          { title: '时间', dataIndex: 'inspected_at', render: (d: string) => d ? new Date(d).toLocaleString() : '-', width: 150 },
          { title: '操作', render: (_, r) => <Button size="small" icon={<EyeOutlined />} onClick={() => showDetail(r)}>查看</Button>, width: 80 },
        ]}
      />

      {/* Create Modal */}
      <Modal title="新建焊接过程检查" open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()} width={700}>
        <Form form={form} onFinish={handleCreate} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="itp_id" label="选择 ITP" rules={[{ required: true }]}>
                <Select showSearch optionFilterProp="label" placeholder="选择ITP"
                  options={itps.map(i => ({ label: i.qa_qc_no + ' - ' + i.project_name, value: i.id, key: i.id }))}
                  onChange={onItpSelect} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="job_log_id" label="工作记录" rules={[{ required: true }]}>
                <Select showSearch optionFilterProp="label" placeholder="先选ITP"
                  options={jobLogs.map(l => ({ label: `${l.log_date} - ${l.part_number || '无件号'}`, value: l.id, key: l.id }))}
                  onChange={onLogSelect} disabled={!jobLogs.length} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="step_id" label="工序" rules={[{ required: true }]}>
            <Select showSearch optionFilterProp="label" placeholder="先选工作记录"
              options={steps.map(s => ({ label: `Step#${s.id} - ${s.result}`, value: s.id, key: s.id }))}
              disabled={!steps.length} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="welder_code" label="焊工编号"><Input placeholder="如: W001" /></Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="wps_no" label="WPS 编号"><Input placeholder="如: WPS-B70F6" /></Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="electrode_spec" label="焊丝规格"><Input placeholder="如: ER70S-6 1.2mm" /></Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="current_amp" label="电流 (A)"><InputNumber style={{ width: '100%' }} step={0.1} /></Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="voltage_v" label="电压 (V)"><InputNumber style={{ width: '100%' }} step={0.1} /></Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="weld_length_mm" label="焊缝长 (mm)"><InputNumber style={{ width: '100%' }} step={0.1} /></Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="heat_input" label="热输入"><InputNumber style={{ width: '100%' }} step={0.01} /></Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="pre_heat_temp" label="预热温度 (°C)"><InputNumber style={{ width: '100%' }} step={0.1} /></Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="post_heat_temp" label="后热温度 (°C)"><InputNumber style={{ width: '100%' }} step={0.1} /></Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* Detail Modal */}
      <Modal title="焊接检查详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={600}>
        {selected && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' }}>
            <p><b>工序ID:</b> {selected.job_log_step_id}</p>
            <p><b>焊工编号:</b> {selected.welder_code || '-'}</p>
            <p><b>WPS:</b> {selected.wps_no || '-'}</p>
            <p><b>焊丝:</b> {selected.electrode_spec || '-'}</p>
            <p><b>电流:</b> {selected.current_amp != null ? `${selected.current_amp} A` : '-'}</p>
            <p><b>电压:</b> {selected.voltage_v != null ? `${selected.voltage_v} V` : '-'}</p>
            <p><b>焊缝长度:</b> {selected.weld_length_mm != null ? `${selected.weld_length_mm} mm` : '-'}</p>
            <p><b>热输入:</b> {selected.heat_input != null ? selected.heat_input : '-'}</p>
            <p><b>预热温度:</b> {selected.pre_heat_temp != null ? `${selected.pre_heat_temp}°C` : '-'}</p>
            <p><b>后热温度:</b> {selected.post_heat_temp != null ? `${selected.post_heat_temp}°C` : '-'}</p>
            <p><b>检查时间:</b> {selected.inspected_at ? new Date(selected.inspected_at).toLocaleString() : '-'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WeldingPage;
