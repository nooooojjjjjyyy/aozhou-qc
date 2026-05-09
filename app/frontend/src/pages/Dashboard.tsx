import React, { useEffect, useState } from 'react';
import { Card, Col, Row, Statistic, Table, Tag, Space } from 'antd';
import { FileTextOutlined, FormOutlined, WarningOutlined, CheckCircleOutlined, CloseCircleOutlined, ThunderboltOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { itpAPI, jobLogAPI } from '../api/client';
import api from '../api/client';

const Dashboard: React.FC = () => {
  const [counts, setCounts] = useState({ itps: 0, jobLogs: 0, punches: 0, weldings: 0, pending: 0 });
  const [recentLogs, setRecentLogs] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [itpRes, jlRes, punchRes, weldRes] = await Promise.all([
          itpAPI.list(), jobLogAPI.list(), jobLogAPI.punchList(), api.get('/welding-inspections'),
        ]);
        const jls = jlRes.data;
        setCounts({
          itps: itpRes.data.length,
          jobLogs: jls.length,
          punches: punchRes.data.length,
          weldings: weldRes.data.length,
          pending: jls.filter((l: any) => l.approval_status === 'pending').length,
        });
        setRecentLogs(jls.slice(0, 5));
      } catch (e) { console.error(e); }
    })();
  }, []);

  const resultColor: Record<string, string> = { pass: 'success', fail: 'error', pending: 'processing' };
  const resultLabel: Record<string, string> = { pass: '通过', fail: '不合格', pending: '待检' };
  const approvalLabel: Record<string, string> = { pending: '待审批', approved: '已通过', rejected: '已驳回' };

  return (
    <div>
      <h2>工作台</h2>

      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col span={8}>
          <Card><Statistic title="ITP 总数" value={counts.itps} prefix={<FileTextOutlined />} valueStyle={{ color: '#1677ff' }} /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="工作记录" value={counts.jobLogs} prefix={<FormOutlined />} valueStyle={{ color: '#1677ff' }} /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="焊接检查" value={counts.weldings} prefix={<ThunderboltOutlined />} valueStyle={{ color: '#1677ff' }} /></Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col span={8}>
          <Card><Statistic title="待审批" value={counts.pending} prefix={<ClockCircleOutlined />} valueStyle={{ color: '#faad14' }} /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="待整改" value={counts.punches} prefix={<WarningOutlined />} valueStyle={{ color: '#cf1322' }} /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="通过率" value={counts.jobLogs > 0 ? Math.round((counts.jobLogs - counts.punches) / counts.jobLogs * 100) : 0} suffix="%" prefix={<CheckCircleOutlined />} valueStyle={{ color: '#3f8600' }} /></Card>
        </Col>
      </Row>

      <Card title="最近工作记录" style={{ marginTop: 16 }}>
        <Table dataSource={recentLogs} rowKey="id" pagination={false} size="small"
          columns={[
            { title: '日期', dataIndex: 'log_date', width: 110 },
            { title: 'ITP', dataIndex: 'itp_id', width: 60 },
            { title: '公件号', dataIndex: 'part_number', render: (v: string) => v || '-' },
            { title: '结果', dataIndex: 'overall_result', width: 80,
              render: (r: string) => <Tag color={resultColor[r]}>{resultLabel[r]}</Tag> },
            { title: '审批', dataIndex: 'approval_status', width: 90,
              render: (s: string) => <Tag>{approvalLabel[s]}</Tag> },
            { title: '检测叙述', dataIndex: 'inspection_desc', ellipsis: true },
            { title: '时间', dataIndex: 'created_at', render: (d: string) => new Date(d).toLocaleString(), width: 160 },
          ]}
        />
      </Card>
    </div>
  );
};

export default Dashboard;
