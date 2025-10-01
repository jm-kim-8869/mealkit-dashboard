import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Download, TrendingUp, TrendingDown } from "lucide-react";

// 확장된 제품 데이터 (리뷰 데이터 기반으로 더 많은 제품 추가)
const productData = [
  // 우동/면류
  {
    id: "1000016600",
    name: "[투다리] 시그니처 김치우동 (2인분)",
    category: "우동/면류",
    regularPrice: 13400,
    discountRate: 15,
    sellingPrice: 11390,
    reviewCount: 96,
    avgSentiment: 0.62,
    sentimentDistribution: { positive: 78, neutral: 15, negative: 3 },
    monthlyTrend: [11200, 11300, 11390, 11450, 11390]
  },
  {
    id: "1000016601",
    name: "[오뚜기] 진라면 밀키트 (4인분)",
    category: "우동/면류",
    regularPrice: 15800,
    discountRate: 20,
    sellingPrice: 12640,
    reviewCount: 124,
    avgSentiment: 0.68,
    sentimentDistribution: { positive: 89, neutral: 28, negative: 7 },
    monthlyTrend: [12800, 12700, 12640, 12590, 12640]
  },
  {
    id: "1000016602",
    name: "[농심] 신라면 볶음면 밀키트",
    category: "우동/면류",
    regularPrice: 9800,
    discountRate: 10,
    sellingPrice: 8820,
    reviewCount: 87,
    avgSentiment: 0.71,
    sentimentDistribution: { positive: 72, neutral: 12, negative: 3 },
    monthlyTrend: [8900, 8850, 8820, 8800, 8820]
  },
  
  // 찌개/국물
  {
    id: "1000016931",
    name: "[마이셰프] 제주식 딱새우 된장찌개",
    category: "찌개/국물",
    regularPrice: 8900,
    discountRate: 10,
    sellingPrice: 8010,
    reviewCount: 30,
    avgSentiment: 0.61,
    sentimentDistribution: { positive: 24, neutral: 5, negative: 1 },
    monthlyTrend: [8100, 8050, 8010, 7980, 8010]
  },
  {
    id: "1000016932",
    name: "[집밥의완성] 김치찌개 밀키트",
    category: "찌개/국물",
    regularPrice: 12500,
    discountRate: 25,
    sellingPrice: 9375,
    reviewCount: 156,
    avgSentiment: 0.74,
    sentimentDistribution: { positive: 128, neutral: 23, negative: 5 },
    monthlyTrend: [9500, 9400, 9375, 9350, 9375]
  },
  {
    id: "1000016933",
    name: "[본죽] 전복죽 밀키트",
    category: "찌개/국물",
    regularPrice: 16800,
    discountRate: 15,
    sellingPrice: 14280,
    reviewCount: 67,
    avgSentiment: 0.69,
    sentimentDistribution: { positive: 52, neutral: 12, negative: 3 },
    monthlyTrend: [14400, 14350, 14280, 14250, 14280]
  },

  // 카레/스튜
  {
    id: "1000016984",
    name: "[슈퍼키친] 일식소고기카레",
    category: "카레/스튜",
    regularPrice: 7400,
    discountRate: 0,
    sellingPrice: 7400,
    reviewCount: 9,
    avgSentiment: 0.64,
    sentimentDistribution: { positive: 7, neutral: 2, negative: 0 },
    monthlyTrend: [7400, 7400, 7400, 7400, 7400]
  },
  {
    id: "1000016985",
    name: "[CJ] 비비고 소고기 미역국",
    category: "카레/스튜",
    regularPrice: 11200,
    discountRate: 18,
    sellingPrice: 9184,
    reviewCount: 203,
    avgSentiment: 0.76,
    sentimentDistribution: { positive: 167, neutral: 28, negative: 8 },
    monthlyTrend: [9300, 9250, 9184, 9150, 9184]
  },
  {
    id: "1000016986",
    name: "[오뚜기] 3분 카레 프리미엄",
    category: "카레/스튜",
    regularPrice: 8600,
    discountRate: 12,
    sellingPrice: 7568,
    reviewCount: 145,
    avgSentiment: 0.65,
    sentimentDistribution: { positive: 98, neutral: 38, negative: 9 },
    monthlyTrend: [7650, 7600, 7568, 7550, 7568]
  },

  // 김밥/도시락
  {
    id: "1000017004",
    name: "[일가집] 햄 꼬마 김밥 세트 179g",
    category: "김밥/도시락",
    regularPrice: 7580,
    discountRate: 0,
    sellingPrice: 7580,
    reviewCount: 76,
    avgSentiment: 0.55,
    sentimentDistribution: { positive: 45, neutral: 28, negative: 3 },
    monthlyTrend: [7580, 7580, 7580, 7580, 7580]
  },
  {
    id: "1000017005",
    name: "[김가네] 참치마요 김밥 밀키트",
    category: "김밥/도시락",
    regularPrice: 9800,
    discountRate: 22,
    sellingPrice: 7644,
    reviewCount: 189,
    avgSentiment: 0.72,
    sentimentDistribution: { positive: 142, neutral: 35, negative: 12 },
    monthlyTrend: [7750, 7700, 7644, 7620, 7644]
  },
  {
    id: "1000017006",
    name: "[CJ] 햇반 도시락 세트",
    category: "김밥/도시락",
    regularPrice: 13500,
    discountRate: 30,
    sellingPrice: 9450,
    reviewCount: 234,
    avgSentiment: 0.68,
    sentimentDistribution: { positive: 178, neutral: 42, negative: 14 },
    monthlyTrend: [9600, 9500, 9450, 9400, 9450]
  },

  // 볶음/구이
  {
    id: "1000017007",
    name: "[동원] 참치김치볶음밥 밀키트",
    category: "볶음/구이",
    regularPrice: 10500,
    discountRate: 14,
    sellingPrice: 9030,
    reviewCount: 167,
    avgSentiment: 0.73,
    sentimentDistribution: { positive: 134, neutral: 25, negative: 8 },
    monthlyTrend: [9100, 9050, 9030, 9000, 9030]
  },
  {
    id: "1000017008",
    name: "[백설] 떡볶이 밀키트 매운맛",
    category: "볶음/구이",
    regularPrice: 6800,
    discountRate: 8,
    sellingPrice: 6256,
    reviewCount: 298,
    avgSentiment: 0.79,
    sentimentDistribution: { positive: 245, neutral: 38, negative: 15 },
    monthlyTrend: [6300, 6280, 6256, 6240, 6256]
  }
];

const categories = ["전체", "우동/면류", "찌개/국물", "카레/스튜", "김밥/도시락", "볶음/구이"];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const CompetitorPriceAnalysis = () => {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const filteredData = useMemo(() => {
    return selectedCategory === "전체" 
      ? productData 
      : productData.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  const categoryDiscountData = useMemo(() => {
    const categoryStats = categories.slice(1).map(category => {
      const categoryProducts = productData.filter(p => p.category === category);
      const avgDiscount = categoryProducts.reduce((sum, p) => sum + p.discountRate, 0) / categoryProducts.length;
      const avgPrice = categoryProducts.reduce((sum, p) => sum + p.sellingPrice, 0) / categoryProducts.length;
      const recommendedPrice = Math.round(avgPrice * 0.9); // 10% 할인 추천
      
      return {
        category,
        avgDiscount: Math.round(avgDiscount),
        avgPrice: Math.round(avgPrice),
        recommendedPrice,
        productCount: categoryProducts.length
      };
    });
    return categoryStats;
  }, []);

  const selectedProductData = selectedProduct 
    ? productData.find(p => p.id === selectedProduct)
    : null;

  const downloadCSV = () => {
    const csvContent = [
      ["제품명", "카테고리", "정상가", "할인율", "판매가", "리뷰수", "평균감정점수"].join(","),
      ...filteredData.map(product => [
        product.name,
        product.category,
        product.regularPrice,
        product.discountRate + "%",
        product.sellingPrice,
        product.reviewCount,
        product.avgSentiment
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "competitor_price_analysis.csv";
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* 필터 및 다운로드 */}
      <Card>
        <CardHeader>
          <CardTitle>경쟁가격 분석</CardTitle>
          <CardDescription>제품군별 할인율과 가격 정보를 분석합니다</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="제품군 선택" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={downloadCSV} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              CSV 다운로드
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 제품군별 할인율 차트 */}
        <Card>
          <CardHeader>
            <CardTitle>제품군별 평균 할인율</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryDiscountData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "평균 할인율"]} />
                <Bar dataKey="avgDiscount" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 제품군별 적정가격 */}
        <Card>
          <CardHeader>
            <CardTitle>제품군별 적정가격 제안</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryDiscountData.map(category => (
                <div key={category.category} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{category.category}</h4>
                    <p className="text-sm text-gray-600">현재 평균: {category.avgPrice.toLocaleString()}원</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">
                      {category.recommendedPrice.toLocaleString()}원
                    </p>
                    <p className="text-xs text-gray-500">권장 판매가</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 제품 목록 */}
      <Card>
        <CardHeader>
          <CardTitle>제품 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredData.map(product => (
              <div 
                key={product.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedProduct === product.id ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-300'
                }`}
                onClick={() => setSelectedProduct(product.id)}
              >
                <h4 className="font-medium mb-2 line-clamp-2">{product.name}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">정상가</span>
                    <span className="line-through text-gray-400">
                      {product.regularPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">할인율</span>
                    <Badge variant={product.discountRate > 0 ? "destructive" : "secondary"}>
                      {product.discountRate}%
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">판매가</span>
                    <span className="font-bold text-blue-600">
                      {product.sellingPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">리뷰</span>
                    <span className="text-sm">{product.reviewCount}개</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 선택된 제품 상세 정보 */}
      {selectedProductData && (
        <Card>
          <CardHeader>
            <CardTitle>제품 상세 정보</CardTitle>
            <CardDescription>{selectedProductData.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">정상가</p>
                    <p className="text-2xl font-bold line-through text-gray-400">
                      {selectedProductData.regularPrice.toLocaleString()}원
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">판매가</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {selectedProductData.sellingPrice.toLocaleString()}원
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">할인율</p>
                    {selectedProductData.discountRate > 0 ? (
                      <TrendingDown className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    {selectedProductData.discountRate}%
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4">고객 반응 분석</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "긍정", value: selectedProductData.sentimentDistribution.positive },
                        { name: "중립", value: selectedProductData.sentimentDistribution.neutral },
                        { name: "부정", value: selectedProductData.sentimentDistribution.negative }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {[0, 1, 2].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">평균 감정 점수</p>
                  <p className="text-xl font-bold">
                    {selectedProductData.avgSentiment.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CompetitorPriceAnalysis;