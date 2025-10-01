import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { Download, TrendingUp, TrendingDown, Package, MessageCircle, AlertTriangle } from "lucide-react";

// 5321개 제품 경쟁가격 분석 데이터
const competitorData = {
  totalProducts: 5321,
  reviewedProducts: 387,
  noReviewProducts: 4934,
  categories: [
    {
      name: "우동/면류",
      totalProducts: 1245,
      reviewedProducts: 89,
      noReviewProducts: 1156,
      avgDiscount: 15.2,
      products: [
        {
          id: "noodle_001",
          name: "투다리 김치우동",
          brand: "투다리",
          category: "우동/면류",
          regularPrice: 12000,
          discountRate: 18,
          sellingPrice: 9840,
          reviewCount: 156,
          avgSentiment: 4.3,
          sentimentDistribution: { positive: 78, neutral: 18, negative: 4 },
          monthlyTrend: [9500, 9600, 9700, 9800, 9840, 9900]
        },
        {
          id: "noodle_002", 
          name: "오뚜기 진라면 밀키트",
          brand: "오뚜기",
          category: "우동/면류",
          regularPrice: 8500,
          discountRate: 12,
          sellingPrice: 7480,
          reviewCount: 89,
          avgSentiment: 4.1,
          sentimentDistribution: { positive: 72, neutral: 22, negative: 6 },
          monthlyTrend: [7200, 7300, 7400, 7450, 7480, 7500]
        },
        {
          id: "noodle_003",
          name: "농심 신라면 밀키트",
          brand: "농심", 
          category: "우동/면류",
          regularPrice: 9200,
          discountRate: 15,
          sellingPrice: 7820,
          reviewCount: 234,
          avgSentiment: 4.4,
          sentimentDistribution: { positive: 81, neutral: 15, negative: 4 },
          monthlyTrend: [7500, 7600, 7700, 7780, 7820, 7850]
        },
        {
          id: "noodle_004",
          name: "CJ 비비고 냉면",
          brand: "CJ제일제당",
          category: "우동/면류", 
          regularPrice: 11500,
          discountRate: 20,
          sellingPrice: 9200,
          reviewCount: 0, // 리뷰 없는 제품
          avgSentiment: 0,
          sentimentDistribution: { positive: 0, neutral: 0, negative: 0 },
          monthlyTrend: [9000, 9100, 9150, 9180, 9200, 9220]
        }
      ]
    },
    {
      name: "찌개/국물",
      totalProducts: 987,
      reviewedProducts: 67,
      noReviewProducts: 920,
      avgDiscount: 12.8,
      products: [
        {
          id: "soup_001",
          name: "백설 딱새우 된장찌개",
          brand: "백설",
          category: "찌개/국물",
          regularPrice: 13500,
          discountRate: 10,
          sellingPrice: 12150,
          reviewCount: 78,
          avgSentiment: 4.2,
          sentimentDistribution: { positive: 75, neutral: 20, negative: 5 },
          monthlyTrend: [11800, 11900, 12000, 12100, 12150, 12200]
        },
        {
          id: "soup_002",
          name: "동원 참치김치찌개",
          brand: "동원F&B",
          category: "찌개/국물",
          regularPrice: 9800,
          discountRate: 15,
          sellingPrice: 8330,
          reviewCount: 45,
          avgSentiment: 3.9,
          sentimentDistribution: { positive: 68, neutral: 25, negative: 7 },
          monthlyTrend: [8100, 8200, 8250, 8300, 8330, 8350]
        },
        {
          id: "soup_003",
          name: "풀무원 순두부찌개",
          brand: "풀무원",
          category: "찌개/국물",
          regularPrice: 10500,
          discountRate: 8,
          sellingPrice: 9660,
          reviewCount: 0, // 리뷰 없는 제품
          avgSentiment: 0,
          sentimentDistribution: { positive: 0, neutral: 0, negative: 0 },
          monthlyTrend: [9500, 9550, 9600, 9630, 9660, 9680]
        }
      ]
    },
    {
      name: "카레/스튜",
      totalProducts: 756,
      reviewedProducts: 45,
      noReviewProducts: 711,
      avgDiscount: 8.5,
      products: [
        {
          id: "curry_001",
          name: "오뚜기 3분 카레",
          brand: "오뚜기",
          category: "카레/스튜",
          regularPrice: 7800,
          discountRate: 5,
          sellingPrice: 7410,
          reviewCount: 67,
          avgSentiment: 4.0,
          sentimentDistribution: { positive: 70, neutral: 25, negative: 5 },
          monthlyTrend: [7200, 7300, 7350, 7380, 7410, 7430]
        },
        {
          id: "curry_002",
          name: "CJ 햇반 카레",
          brand: "CJ제일제당",
          category: "카레/스튜",
          regularPrice: 8900,
          discountRate: 12,
          sellingPrice: 7832,
          reviewCount: 0, // 리뷰 없는 제품
          avgSentiment: 0,
          sentimentDistribution: { positive: 0, neutral: 0, negative: 0 },
          monthlyTrend: [7600, 7700, 7750, 7800, 7832, 7850]
        }
      ]
    },
    {
      name: "김밥/도시락",
      totalProducts: 1123,
      reviewedProducts: 98,
      noReviewProducts: 1025,
      avgDiscount: 18.3,
      products: [
        {
          id: "kimbap_001",
          name: "CJ 비비고 김밥세트",
          brand: "CJ제일제당",
          category: "김밥/도시락",
          regularPrice: 15000,
          discountRate: 25,
          sellingPrice: 11250,
          reviewCount: 123,
          avgSentiment: 4.1,
          sentimentDistribution: { positive: 73, neutral: 22, negative: 5 },
          monthlyTrend: [10800, 10900, 11000, 11150, 11250, 11300]
        },
        {
          id: "kimbap_002",
          name: "풀무원 집김밥",
          brand: "풀무원",
          category: "김밥/도시락",
          regularPrice: 8500,
          discountRate: 15,
          sellingPrice: 7225,
          reviewCount: 0, // 리뷰 없는 제품
          avgSentiment: 0,
          sentimentDistribution: { positive: 0, neutral: 0, negative: 0 },
          monthlyTrend: [7000, 7100, 7150, 7200, 7225, 7250]
        }
      ]
    },
    {
      name: "볶음/구이",
      totalProducts: 834,
      reviewedProducts: 56,
      noReviewProducts: 778,
      avgDiscount: 14.7,
      products: [
        {
          id: "stirfry_001",
          name: "오뚜기 볶음밥",
          brand: "오뚜기",
          category: "볶음/구이",
          regularPrice: 9500,
          discountRate: 18,
          sellingPrice: 7790,
          reviewCount: 89,
          avgSentiment: 4.2,
          sentimentDistribution: { positive: 76, neutral: 19, negative: 5 },
          monthlyTrend: [7500, 7600, 7700, 7750, 7790, 7820]
        },
        {
          id: "stirfry_002",
          name: "농심 떡볶이",
          brand: "농심",
          category: "볶음/구이",
          regularPrice: 6800,
          discountRate: 10,
          sellingPrice: 6120,
          reviewCount: 0, // 리뷰 없는 제품
          avgSentiment: 0,
          sentimentDistribution: { positive: 0, neutral: 0, negative: 0 },
          monthlyTrend: [6000, 6050, 6080, 6100, 6120, 6140]
        }
      ]
    },
    {
      name: "기타",
      totalProducts: 376,
      reviewedProducts: 32,
      noReviewProducts: 344,
      avgDiscount: 9.2,
      products: [
        {
          id: "etc_001",
          name: "동원 참치마요 샐러드",
          brand: "동원F&B",
          category: "기타",
          regularPrice: 7200,
          discountRate: 8,
          sellingPrice: 6624,
          reviewCount: 34,
          avgSentiment: 3.8,
          sentimentDistribution: { positive: 65, neutral: 28, negative: 7 },
          monthlyTrend: [6400, 6500, 6550, 6600, 6624, 6650]
        }
      ]
    }
  ]
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

const CompetitorPriceAnalysis = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  // 전체 제품 목록 생성
  const allProducts = useMemo(() => {
    return competitorData.categories.flatMap(category => category.products);
  }, []);

  // 필터링된 제품 목록
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "전체") {
      return allProducts;
    }
    return allProducts.filter(product => product.category === selectedCategory);
  }, [selectedCategory, allProducts]);

  // 선택된 제품 정보
  const selectedProductData = useMemo(() => {
    return allProducts.find(product => product.id === selectedProduct);
  }, [selectedProduct, allProducts]);

  // 카테고리별 할인율 데이터
  const categoryDiscountData = useMemo(() => {
    return competitorData.categories.map(category => ({
      category: category.name,
      avgDiscount: category.avgDiscount,
      totalProducts: category.totalProducts,
      reviewedProducts: category.reviewedProducts,
      noReviewProducts: category.noReviewProducts
    }));
  }, []);

  // CSV 다운로드 함수
  const downloadCSV = () => {
    const csvContent = [
      ["제품명", "브랜드", "카테고리", "정가", "할인율", "판매가", "리뷰수", "평점"].join(","),
      ...allProducts.map(product => [
        `"${product.name}"`,
        product.brand,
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
      {/* 헤더 및 필터 */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">경쟁가격 분석</h2>
          <p className="text-gray-600">
            총 {competitorData.totalProducts.toLocaleString()}개 제품 중 {competitorData.reviewedProducts}개 리뷰 보유
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="카테고리 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="전체">전체</SelectItem>
              {competitorData.categories.map(category => (
                <SelectItem key={category.name} value={category.name}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={downloadCSV} className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            CSV 다운로드
          </Button>
        </div>
      </div>

      {/* 주요 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 제품 수</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{competitorData.totalProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">전체 경쟁사 제품</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">리뷰 보유 제품</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{competitorData.reviewedProducts}</div>
            <p className="text-xs text-muted-foreground">
              전체의 {((competitorData.reviewedProducts / competitorData.totalProducts) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">리뷰 없는 제품</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{competitorData.noReviewProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              전체의 {((competitorData.noReviewProducts / competitorData.totalProducts) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 할인율</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {(competitorData.categories.reduce((sum, cat) => sum + cat.avgDiscount, 0) / competitorData.categories.length).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">전 카테고리 평균</p>
          </CardContent>
        </Card>
      </div>

      {/* 카테고리별 분석 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>카테고리별 할인율 분석</CardTitle>
            <CardDescription>제품군별 평균 할인율 및 제품 수</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryDiscountData}>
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
                    name === "avgDiscount" ? `${value}%` : `${value.toLocaleString()}개`,
                    name === "avgDiscount" ? "평균 할인율" : "총 제품 수"
                  ]}
                />
                <Bar dataKey="avgDiscount" fill="#8884d8" name="평균 할인율" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>리뷰 보유 현황</CardTitle>
            <CardDescription>카테고리별 리뷰 보유 제품 비율</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {competitorData.categories.map((category, index) => (
                <div key={category.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{category.name}</span>
                    <span className="text-sm text-gray-600">
                      {category.reviewedProducts}/{category.totalProducts.toLocaleString()}
                    </span>
                  </div>
                  <Progress 
                    value={(category.reviewedProducts / category.totalProducts) * 100}
                    className="h-2"
                  />
                  <div className="text-xs text-gray-500">
                    리뷰 보유율: {((category.reviewedProducts / category.totalProducts) * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 제품 목록 및 상세 정보 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>제품 목록</CardTitle>
            <CardDescription>
              {selectedCategory === "전체" 
                ? `전체 ${allProducts.length}개 제품` 
                : `${selectedCategory} ${filteredProducts.length}개 제품`
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedProduct === product.id ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedProduct(product.id)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{product.name}</h4>
                      <p className="text-xs text-gray-600">{product.brand}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {product.discountRate}% 할인
                        </Badge>
                        {product.reviewCount > 0 ? (
                          <Badge variant="secondary" className="text-xs">
                            리뷰 {product.reviewCount}개
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="text-xs">
                            리뷰 없음
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">
                        {product.sellingPrice.toLocaleString()}원
                      </div>
                      <div className="text-xs text-gray-500 line-through">
                        {product.regularPrice.toLocaleString()}원
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>제품 상세 정보</CardTitle>
            <CardDescription>
              {selectedProductData ? selectedProductData.name : "제품을 선택하세요"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedProductData ? (
              <div className="space-y-4">
                {/* 기본 정보 */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">브랜드</p>
                    <p className="font-medium">{selectedProductData.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">카테고리</p>
                    <p className="font-medium">{selectedProductData.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">정가</p>
                    <p className="font-medium">{selectedProductData.regularPrice.toLocaleString()}원</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">판매가</p>
                    <p className="font-medium text-blue-600">{selectedProductData.sellingPrice.toLocaleString()}원</p>
                  </div>
                </div>

                {/* 할인 정보 */}
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">할인율</span>
                    <span className="text-lg font-bold text-blue-600">
                      {selectedProductData.discountRate}%
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {(selectedProductData.regularPrice - selectedProductData.sellingPrice).toLocaleString()}원 절약
                  </div>
                </div>

                {/* 리뷰 정보 */}
                {selectedProductData.reviewCount > 0 ? (
                  <div>
                    <h4 className="font-medium mb-2">고객 반응 분석</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">평균 평점</span>
                        <span className="font-medium">{selectedProductData.avgSentiment}/5.0</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">총 리뷰 수</span>
                        <span className="font-medium">{selectedProductData.reviewCount}개</span>
                      </div>
                    </div>
                    
                    {/* 감정 분포 */}
                    <div className="mt-3">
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
                            outerRadius={60}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          >
                            {[
                              { name: "긍정", value: selectedProductData.sentimentDistribution.positive },
                              { name: "중립", value: selectedProductData.sentimentDistribution.neutral },
                              { name: "부정", value: selectedProductData.sentimentDistribution.negative }
                            ].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-orange-50 rounded-lg text-center">
                    <AlertTriangle className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <p className="text-sm text-orange-700">리뷰가 없는 제품입니다</p>
                    <p className="text-xs text-orange-600 mt-1">
                      고객 피드백 수집이 필요합니다
                    </p>
                  </div>
                )}

                {/* 가격 추이 */}
                <div>
                  <h4 className="font-medium mb-2">월별 가격 추이</h4>
                  <ResponsiveContainer width="100%" height={150}>
                    <LineChart data={selectedProductData.monthlyTrend.map((price, index) => ({
                      month: `${index + 1}월`,
                      price
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value.toLocaleString()}원`, "가격"]} />
                      <Line type="monotone" dataKey="price" stroke="#8884d8" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Package className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>제품을 선택하면</p>
                <p>상세한 가격 분석을 확인할 수 있습니다</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CompetitorPriceAnalysis;