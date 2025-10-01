// 예: src/pages/Dashboard.tsx
import { useEffect, useState } from 'react';
import { fetchOverview } from '@/lib/api'; // 방금 만든 함수

type Overview = { totalProducts: number; reviewed: number; discountRate: number };

export default function Dashboard() {
  const [data, setData] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4">로딩중…</div>;
  if (!data) return <div className="p-4">데이터 없음</div>;

  return (
    <div className="p-4 grid gap-4 md:grid-cols-3">
      <Card title="총 제품 수" value={data.totalProducts.toLocaleString()} />
      <Card title="리뷰 보유 제품" value={data.reviewed.toLocaleString()} />
      <Card title="평균 할인율" value={`${data.discountRate}%`} />
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl shadow p-6">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
