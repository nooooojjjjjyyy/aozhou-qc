import React, { useEffect, useState } from 'react';
import { Table, Tag, Select, DatePicker, Space, Card, Row, Col, Statistic } from 'antd';
import { FileTextOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { itpAPI, jobLogAPI } from '../api/client';
import dayjs from 'dayjs';

const CombineTable: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [itps, setItps] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterItp, setFilterItp] = useState<number | undefined>();
  const [filterResult, setFilterResult] = useState<string | undefined>();
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

  useEffect(() => {
    itpAPI.list().then(r => setItps(r.data));
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (filterItp) params.itp_id = filterItp;
      const res = await jobLogAPI.list(params);
      let data = res.data;

      // Filter by result
      if (filterResult) data = data.filter((l: any) => l.overall_result === filterResult);

      // Filter by date range
      if (dateRange) {
        const [d1, d2] = dateRange;
        data = data.filter((l: any) => {
          const d = dayjs(l.log_date);
          return d.isAfter(d1.subtract(1, 'day')) && d.isBefore(d2.add(1, 'day'));
        });
      }

      setLogs(data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { loadData(); }, [filterItp, filterResult, dateRange]);

  const resultColor: Record<string, string> = { pass: 'success', fail: 'error', pending: 'processing' };
  const resultLabel: Record<string, string> = { pass: '通过', fail: '不合格', pending: '待检' };
  const approvalColor: Record<string, string> = { pending: 'default', approved: 'success', rejected: 'error' };
  const approvalLabel: Record<string, string> = { pending: '待审批', approved: '已通过', rejected: '已驳回' };

  const stats = {
    total: logs.length,
    pass: logs.filter(l => l.overall_result === 'pass').length,
    fail: logs.filter(l => l.overall_result === 'fail').length,
    pending: logs.filter(l => l.overall_result === 'pending').length,
  };

  return (
    <div>
      <h2>合并表 — Combined Inspection Summary</h2>

      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card size="small"><Statistic title="总记录" value={stats.total} prefix={<FileTextOutlined />} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="通过" value={stats.pass} valueStyle={{ color: '#3f8600' }} prefix={<CheckCircleOutlined />} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="不合格" value={stats.fail} valueStyle={{ color: '#cf1322' }} prefix={<CloseCircleOutlined />} /></Card>
        </Col>
        <Col span={6}>
          <Card size="small"><Statistic title="待检" value={stats.pending} /></Card>
        </Col>
      </Row>

      <Space style={{ marginBottom: 16 }}>
        <Select
          allowClear
          showSearch
          optionFilterProp="label"
          placeholder="ITP筛选"
          style={{ width: 240 }}
          value={filterItp}
          onChange={setFilterItp}
          options={itps.map(i => ({ label: i.qa_qc_no + ' - ' + i.project_name, value: i.id, key: i.id }))}
        />
        <Select
          allowClear
          placeholder="结果筛选"
          style={{ width: 120 }}
          value={filterResult}
          onChange={setFilterResult}
          options={[
            { label: '通过', value: 'pass' },
            { label: '不合格', value: 'fail' },
            { label: '待检', value: 'pending' },
          ]}
        />
        <DatePicker.RangePicker
          value={dateRange as any}
          onChange={(dates) => setDateRange(dates as any)}
          style={{ width: 260 }}
        />
      </Space>

      <Table dataSource={logs} rowKey="id" loading={loading}
        columns={[
          { title: 'QA/QC号', render: (_, r) => {
            const itp = itps.find(i => i.id === r.itp_id);
            return itp?.qa_qc_no || `ITP#${r.itp_id}`;
          }, width: 180 },
          { title: '项目', render: (_, r) => {
            const itp = itps.find(i => i.id === r.itp_id);
            return itp?.project_name || '';
          }, ellipsis: true },
          { title: '日期', dataIndex: 'log_date', width: 110 },
          { title: '公件号', dataIndex: 'part_number', width: 120, render: (v: string) => v || '-' },
          { title: '结果', dataIndex: 'overall_result', width: 100,
            render: (r: string) => <Tag color={resultColor[r]}>{resultLabel[r]}</Tag> },
          { title: '审批', dataIndex: 'approval_status', width: 100,
            render: (s: string) => <Tag color={approvalColor[s]}>{approvalLabel[s]}</Tag> },
          { title: '工序数', render: (_, r) => {
            const passed = r.steps?.filter((s: any) => s.result === 'pass').length || 0;
            const failed = r.steps?.filter((s: any) => s.result === 'fail').length || 0;
            const total = r.steps?.length || 0;
            return <span>{total} ({passed}✅ {failed}❌)</span>;
          }, width: 120 },
          { title: '检测叙述', dataIndex: 'inspection_desc', ellipsis: true },
          { title: '建议', dataIndex: 'recommendation', ellipsis: true },
          { title: '创建时间', dataIndex: 'created_at', render: (d: string) => new Date(d).toLocaleString(), width: 160 },
        ]}
      />
    </div>
  );
};

export default CombineTable;
