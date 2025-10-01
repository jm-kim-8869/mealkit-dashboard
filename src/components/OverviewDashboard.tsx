import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, TrendingDown, Package, MessageCircle, Globe, Truck, Star, AlertTriangle } from "lucide-react";

// 종합 통계 데이터
const overviewStats = {
  totalProducts: 5321,
  reviewedProducts: 387,
  noReviewProducts: 4934,
  totalReviews: 12847,
  avgRating: 4.2,
  totalCountries: 9,
  activeRoutes: 24,
  avgDiscount: 12.8
};

// 제품군별 통계 (5321개 제품 반영)
const categoryStats = [
  { category: "우동/면류", total: 1245, reviewed: 89, noReview: 1156, avgPrice: 9800, avgDiscount: 15.2 },
  { category: "찌개/국물", total: 987, reviewed: 67, noReview: 920, avgPrice: 11200, avgDiscount: 12.8 },
  { category: "카레/스튜", total: 756, reviewed: 45, noReview: 711, avgPrice: 8900, avgDiscount: 8.5 },
  { category: "김밥/도시락", total: 1123, reviewed: 98, noReview: 1025, avgPrice: 7600, avgDiscount: 18.3 },
  { category: "볶음/구이", total: 834, reviewed: 56, noReview: 778, avgPrice: 8400, avgDiscount: 14.7 },
  { category: "기타", total: 376, reviewed: 32, noReview: 344, avgPrice: 6800, avgDiscount: 9.2 }
];

// 월별 트렌드 데이터
const monthlyTrends = [
  { month: "2024-07", products: 4890, reviews: 1234, sales: 145000 },
  { month: "2024-08", products: 5012, reviews: 1456, sales: 167000 },
  { month: "2024-09", products: 5156, reviews: 1678, sales: 189000 },
  { month: "2024-10", products: 5321, reviews: 1823, sales: 212000 },
];

// 리뷰 분포 데이터
const reviewDistribution = [
  { name: "리뷰 있음", value: 387, percentage: 7.3 },
  { name: "리뷰 없음", value: 4934, percentage: 92.7 }
];

// 국가별 요약 데이터
const countrySummary = [
  { country: "한국", code: "KR", products: 1245, avgPrice: 8500, marketShare: 23.4 },
  { country: "일본", code: "JP", products: 987, avgPrice: 9200, marketShare: 18.5 },
  { country: "중국", code: "CN", products: 1456, avgPrice: 6800, marketShare: 27.4 },
  { country: "미국", code: "US", products: 756, avgPrice: 12000, marketShare: 14.2 },
  { country: "독일", code: "DE", products: 432, avgPrice: 11500, marketShare: 8.1 },
  { country: "기타", code: "ETC", products: 445, avgPrice: 10200, marketShare: 8.4 }
];

// 제품군별 긍정 키워드 비율 (리뷰분석에서 이동)
const keywordsByCategory = [
  { category: "우동/면류", positiveRatio: 82, totalKeywords: 45, positiveKeywords: 37 },
  { category: "찌개/국물", positiveRatio: 85, totalKeywords: 32, positiveKeywords: 27 },
  { category: "카레/스튜", positiveRatio: 75, totalKeywords: 18, positiveKeywords: 14 },
  { category: "김밥/도시락", positiveRatio: 72, totalKeywords: 22, positiveKeywords: 16 },
  { category: "볶음/구이", positiveRatio: 70, totalKeywords: 25, positiveKeywords: 18 },
  { category: "전체", positiveRatio: 78, totalKeywords: 142, positiveKeywords: 111 }
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

const OverviewDashboard = () => {
  return (
    <div className="space-y-6">
      {/* 헤더 섹션 */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          밀키트 시장 종합 개요
        </h2>
        <p className="text-lg text-gray-600">
          전체 {overviewStats.totalProducts.toLocaleString()}개 제품에 대한 종합 분석 리포트
        </p>
      </div>

      {/* 주요 지표 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 제품 수</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overviewStats.totalProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              전체 경쟁사 제품
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">리뷰 보유 제품</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{overviewStats.reviewedProducts}</div>
            <p className="text-xs text-muted-foreground">
              전체의 {((overviewStats.reviewedProducts / overviewStats.totalProducts) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">리뷰 없는 제품</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{overviewStats.noReviewProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              전체의 {((overviewStats.noReviewProducts / overviewStats.totalProducts) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 할인율</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{overviewStats.avgDiscount}%</div>
            <p className="text-xs text-muted-foreground">
              전 제품군 평균
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 리뷰 분포 및 월별 성장 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>제품별 리뷰 보유 현황</CardTitle>
            <CardDescription>전체 5,321개 제품 중 리뷰 보유 비율</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={reviewDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                >
                  {reviewDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#22c55e' : '#f97316'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value.toLocaleString(), "제품 수"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm">리뷰 있음</span>
                </div>
                <span className="font-medium">{overviewStats.reviewedProducts}개</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm">리뷰 없음</span>
                </div>
                <span className="font-medium">{overviewStats.noReviewProducts.toLocaleString()}개</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>월별 성장 추이</CardTitle>
            <CardDescription>제품 수 및 리뷰 증가 현황</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="products" stroke="#8884d8" strokeWidth={2} name="제품 수" />
                <Line type="monotone" dataKey="reviews" stroke="#82ca9d" strokeWidth={2} name="리뷰 수" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 제품군별 상세 분석 */}
      <Card>
        <CardHeader>
          <CardTitle>제품군별 상세 현황</CardTitle>
          <CardDescription>카테고리별 제품 수, 리뷰 현황, 평균 가격 분석</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {categoryStats.map((category, index) => (
              <div key={category.category} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-lg">{category.category}</h4>
                  <Badge variant="outline">
                    총 {category.total.toLocaleString()}개
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">리뷰 있음</p>
                    <p className="text-xl font-bold text-green-600">{category.reviewed}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">리뷰 없음</p>
                    <p className="text-xl font-bold text-orange-600">{category.noReview.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">평균 가격</p>
                    <p className="text-xl font-bold text-blue-600">{category.avgPrice.toLocaleString()}원</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">평균 할인율</p>
                    <p className="text-xl font-bold text-purple-600">{category.avgDiscount}%</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>리뷰 보유율</span>
                    <span>{((category.reviewed / category.total) * 100).toFixed(1)}%</span>
                  </div>
                  <Progress 
                    value={(category.reviewed / category.total) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 제품군별 할인율 분석 */}
      <Card>
        <CardHeader>
          <CardTitle>제품군별 할인율 분석</CardTitle>
          <CardDescription>카테고리별 평균 할인율 및 가격 경쟁력</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={categoryStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="category" 
                angle={-45}
                textAnchor="end"
                height={80}
                fontSize={12}
              />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  name === "avgDiscount" ? `${value}%` : `${value.toLocaleString()}원`,
                  name === "avgDiscount" ? "평균 할인율" : "평균 가격"
                ]}
              />
              <Bar dataKey="avgDiscount" fill="#8884d8" name="평균 할인율" />
              <Bar dataKey="avgPrice" fill="#82ca9d" name="평균 가격" />
            </BarChart>
          </ResponsiveContainer>
          
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            {categoryStats.map((category, index) => (
              <div key={category.category} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-gray-700">{category.category}</div>
                <div className="text-lg font-bold text-blue-600">{category.avgDiscount}%</div>
                <div className="text-xs text-gray-500">{category.avgPrice.toLocaleString()}원</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 주요 인사이트 */}
      <Card>
        <CardHeader>
          <CardTitle>주요 인사이트</CardTitle>
          <CardDescription>데이터 분석을 통한 핵심 발견사항</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h4 className="font-semibold text-orange-600">주의 사항</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5" />
                <span>전체 제품의 92.7%가 리뷰 부재 상태</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5" />
                <span>카레/스튜 카테고리 8.5% 낮은 할인율</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5" />
                <span>미국 시장 평균 가격 12,000원으로 최고가</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* 제품군별 긍정 키워드 비율 */}
      <Card>
        <CardHeader>
          <CardTitle>제품군별 긍정 키워드 비율</CardTitle>
          <CardDescription>각 제품군의 긍정적 키워드 비율 비교 (리뷰 분석 기반)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={keywordsByCategory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="positiveRatio" fill="#22c55e" name="긍정 비율 (%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default OverviewDashboard;