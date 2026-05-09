import React, { useEffect, useState } from 'react';
import { Table, Tag } from 'antd';
import { jobLogAPI } from '../api/client';

const PunchList: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const res = await jobLogAPI.punchList(); setItems(res.data); } catch (e) { console.error(e); }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>待整改清单</h2>
      <Table dataSource={items} rowKey="step_id" loading={loading}
        columns={[
          { title: 'QA/QC', dataIndex: 'qa_qc_no' },
          { title: '工序', dataIndex: 'process_step_name' },
          { title: '结果', dataIndex: 'result', render: () => <Tag color="error">fail</Tag> },
          { title: '备注', dataIndex: 'remark' },
          { title: '日期', dataIndex: 'log_date' },
        ]}
      />
    </div>
  );
};

export default PunchList;
