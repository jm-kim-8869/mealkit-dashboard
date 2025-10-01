import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { Download, TrendingUp, TrendingDown, Globe, ShoppingCart, Search } from "lucide-react";

// 확장된 밀키트 트렌드 데이터
const mealkitTrendsData = [
  // 미국
  {
    date: "2024-01-01",
    countryCode: "US",
    country: "United States",
    channel: "Online",
    salesIndex: 122.3,
    searchIndex: 107.68,
    orderCount: 1445
  },
  {
    date: "2024-01-01",
    countryCode: "US",
    country: "United States",
    channel: "Offline",
    salesIndex: 63.36,
    searchIndex: 158.33,
    orderCount: 1628
  },
  
  // 한국
  {
    date: "2024-01-01",
    countryCode: "KR",
    country: "South Korea",
    channel: "Online",
    salesIndex: 162.41,
    searchIndex: 84.43,
    orderCount: 759
  },
  {
    date: "2024-01-01",
    countryCode: "KR",
    country: "South Korea",
    channel: "Offline",
    salesIndex: 76.92,
    searchIndex: 157.75,
    orderCount: 745
  },
  
  // 일본
  {
    date: "2024-01-01",
    countryCode: "JP",
    country: "Japan",
    channel: "Online",
    salesIndex: 85.98,
    searchIndex: 83.85,
    orderCount: 1523
  },
  {
    date: "2024-01-01",
    countryCode: "JP",
    country: "Japan",
    channel: "Offline",
    salesIndex: 152.7,
    searchIndex: 133.49,
    orderCount: 1229
  },
  
  // 중국
  {
    date: "2024-01-01",
    countryCode: "CN",
    country: "China",
    channel: "Online",
    salesIndex: 126.71,
    searchIndex: 84.87,
    orderCount: 1234
  },
  {
    date: "2024-01-01",
    countryCode: "CN",
    country: "China",
    channel: "Offline",
    salesIndex: 98.45,
    searchIndex: 142.33,
    orderCount: 1567
  },
  
  // 독일
  {
    date: "2024-01-01",
    countryCode: "DE",
    country: "Germany",
    channel: "Online",
    salesIndex: 138.14,
    searchIndex: 113.03,
    orderCount: 1545
  },
  {
    date: "2024-01-01",
    countryCode: "DE",
    country: "Germany",
    channel: "Offline",
    salesIndex: 94.62,
    searchIndex: 154.75,
    orderCount: 1431
  },
  
  // 영국
  {
    date: "2024-01-01",
    countryCode: "UK",
    country: "United Kingdom",
    channel: "Online",
    salesIndex: 143.57,
    searchIndex: 109.64,
    orderCount: 1062
  },
  {
    date: "2024-01-01",
    countryCode: "UK",
    country: "United Kingdom",
    channel: "Offline",
    salesIndex: 101.15,
    searchIndex: 103.98,
    orderCount: 1270
  },
  
  // 호주
  {
    date: "2024-01-01",
    countryCode: "AU",
    country: "Australia",
    channel: "Online",
    salesIndex: 142.81,
    searchIndex: 94.75,
    orderCount: 675
  },
  {
    date: "2024-01-01",
    countryCode: "AU",
    country: "Australia",
    channel: "Offline",
    salesIndex: 111.97,
    searchIndex: 58.06,
    orderCount: 772
  },
  
  // 캐나다
  {
    date: "2024-01-01",
    countryCode: "CA",
    country: "Canada",
    channel: "Online",
    salesIndex: 67.51,
    searchIndex: 105.44,
    orderCount: 799
  },
  {
    date: "2024-01-01",
    countryCode: "CA",
    country: "Canada",
    channel: "Offline",
    salesIndex: 95.27,
    searchIndex: 112.87,
    orderCount: 1124
  },
  
  // 싱가포르
  {
    date: "2024-01-01",
    countryCode: "SG",
    country: "Singapore",
    channel: "Online",
    salesIndex: 178.23,
    searchIndex: 156.78,
    orderCount: 456
  },
  {
    date: "2024-01-01",
    countryCode: "SG",
    country: "Singapore",
    channel: "Offline",
    salesIndex: 134.56,
    searchIndex: 189.34,
    orderCount: 523
  }
];

// 월별 트렌드 데이터 생성 (더 현실적인 패턴)
const generateMonthlyTrends = (country: string) => {
  const months = ["2024-01", "2024-02", "2024-03", "2024-04", "2024-05", "2024-06"];
  const baseData = mealkitTrendsData.find(d => d.country === country && d.channel === "Online");
  
  if (!baseData) return [];
  
  return months.map((month, index) => {
    // 계절적 패턴 반영 (겨울철 증가, 여름철 감소)
    const seasonalFactor = month.includes("01") || month.includes("02") ? 1.2 : 
                          month.includes("05") || month.includes("06") ? 0.9 : 1.0;
    
    // 성장 트렌드 반영
    const growthFactor = 1 + (index * 0.03);
    
    return {
      month,
      salesIndex: Math.round(baseData.salesIndex * seasonalFactor * growthFactor + (Math.random() - 0.5) * 10),
      searchIndex: Math.round(baseData.searchIndex * seasonalFactor * growthFactor + (Math.random() - 0.5) * 8),
      orderCount: Math.round(baseData.orderCount * seasonalFactor * growthFactor + (Math.random() - 0.5) * 100)
    };
  });
};

// 예측 가격 계산 (더 정교한 알고리즘)
const calculatePredictedPrice = (salesIndex: number, searchIndex: number, orderCount: number, country: string) => {
  const basePrices = {
    "South Korea": 8500,
    "Japan": 9200,
    "United States": 12000,
    "China": 6800,
    "Germany": 11500,
    "United Kingdom": 13200,
    "Australia": 14500,
    "Canada": 11800,
    "Singapore": 15600
  };
  
  const basePrice = basePrices[country as keyof typeof basePrices] || 10000;
  const demandFactor = (salesIndex + searchIndex) / 200;
  const volumeFactor = Math.log(orderCount + 1) / 8;
  const marketFactor = country === "Singapore" ? 1.3 : country === "China" ? 0.8 : 1.0;
  
  return Math.round(basePrice * demandFactor * volumeFactor * marketFactor);
};

const countries = [
  { code: "KR", name: "South Korea", label: "한국" },
  { code: "JP", name: "Japan", label: "일본" },
  { code: "US", name: "United States", label: "미국" },
  { code: "CN", name: "China", label: "중국" },
  { code: "DE", name: "Germany", label: "독일" },
  { code: "UK", name: "United Kingdom", label: "영국" },
  { code: "AU", name: "Australia", label: "호주" },
  { code: "CA", name: "Canada", label: "캐나다" },
  { code: "SG", name: "Singapore", label: "싱가포르" }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

const MealkitTrends = () => {
  const [selectedCountry, setSelectedCountry] = useState("South Korea");
  const [selectedMetric, setSelectedMetric] = useState("salesIndex");
  const [selectedChannel, setSelectedChannel] = useState("전체");

  const filteredData = useMemo(() => {
    return mealkitTrendsData.filter(item => {
      const countryMatch = item.country === selectedCountry;
      const channelMatch = selectedChannel === "전체" || item.channel === selectedChannel;
      return countryMatch && channelMatch;
    });
  }, [selectedCountry, selectedChannel]);

  const monthlyTrends = useMemo(() => {
    return generateMonthlyTrends(selectedCountry);
  }, [selectedCountry]);

  const countryComparison = useMemo(() => {
    return countries.map(country => {
      const countryData = mealkitTrendsData.filter(d => d.country === country.name);
      const totalSales = countryData.reduce((sum, d) => sum + d.salesIndex, 0);
      const totalSearch = countryData.reduce((sum, d) => sum + d.searchIndex, 0);
      const totalOrders = countryData.reduce((sum, d) => sum + d.orderCount, 0);
      
      return {
        country: country.label,
        countryCode: country.code,
        avgSalesIndex: Math.round(totalSales / countryData.length),
        avgSearchIndex: Math.round(totalSearch / countryData.length),
        totalOrders,
        predictedPrice: calculatePredictedPrice(
          totalSales / countryData.length,
          totalSearch / countryData.length,
          totalOrders / countryData.length,
          country.name
        )
      };
    });
  }, []);

  // 국가별 실시간 밀키트 뉴스 데이터
  const countryNews = {
    "South Korea": [
      {
        title: "2025년 간편식 시장 트렌드: 프리미엄 밀키트가 뜬다!",
        date: "2024-10-01",
        source: "Accio",
        summary: "글로벌 밀키트 시장 2024년 181억 달러에서 2034년까지 연평균 12.4% 성장 전망"
      },
      {
        title: "밀키트 시장 성장 지속… 프레시지, 2024 간편식 소비 트렌드 공개",
        date: "2024-09-28",
        source: "핀포인트뉴스",
        summary: "국내 밀키트 시장 규모 2018년 345억 원에서 2023년 3821억 원으로 5년 만에 약 10배 성장"
      },
      {
        title: "차례상에 올라가는 밀키트..식품업계 고물가에 추석명절 음식 정조준",
        date: "2024-09-25",
        source: "머니투데이",
        summary: "고물가 지속으로 쉽고 저렴한 차례상 차리기 위한 간편식과 밀키트 주목"
      },
      {
        title: "밀키트 성장 한계 '프리미엄'으로 돌파",
        date: "2024-09-20",
        source: "식품음료신문",
        summary: "코로나19 팬데믹으로 급성장했던 밀키트 시장, 인기 맛집과 유명 셰프 협업으로 돌파구 모색"
      }
    ],
    "Japan": [
      {
        title: "日本のミールキット市場、2024年に大幅成長",
        date: "2024-09-30",
        source: "日経新聞",
        summary: "일본 밀키트 시장이 건강 의식 증가와 1인 가구 증가로 2024년 대폭 성장"
      },
      {
        title: "コロナ後の食生活変化、ミールキット需要継続",
        date: "2024-09-25",
        source: "食品産業新聞",
        summary: "코로나19 이후 식생활 변화로 밀키트 수요가 지속적으로 증가하는 추세"
      },
      {
        title: "高齢者向けミールキット市場拡大",
        date: "2024-09-20",
        source: "朝日新聞",
        summary: "고령자를 대상으로 한 밀키트 시장이 영양 관리 니즈 증가로 확대"
      },
      {
        title: "オンライン食材宅配サービス競争激化",
        date: "2024-09-15",
        source: "読売新聞",
        summary: "온라인 식재료 배송 서비스 경쟁이 치열해지며 밀키트 품질 향상 경쟁"
      }
    ],
    "United States": [
      {
        title: "US Meal Kit Market Reaches $7.9 Billion in 2024",
        date: "2024-09-28",
        source: "Food Business Magazine",
        summary: "미국 밀키트 시장이 2024년 79억 달러 규모로 성장, 전년 대비 4% 증가"
      },
      {
        title: "HelloFresh Reports Strong Q3 Growth Despite Challenges",
        date: "2024-09-25",
        source: "Reuters",
        summary: "헬로프레시가 도전적인 환경에도 불구하고 3분기 강력한 성장 보고"
      },
      {
        title: "Meal Kit Companies Focus on Sustainability",
        date: "2024-09-20",
        source: "Bloomberg",
        summary: "밀키트 회사들이 지속가능성에 집중하며 친환경 포장재 도입 확산"
      },
      {
        title: "Blue Apron Partners with Celebrity Chefs",
        date: "2024-09-15",
        source: "Wall Street Journal",
        summary: "블루 에이프런이 유명 셰프들과 파트너십을 통해 프리미엄 라인 확장"
      }
    ],
    "China": [
      {
        title: "中国预制菜市场规模突破4000亿元",
        date: "2024-09-30",
        source: "新华网",
        summary: "중국 조리식품(밀키트) 시장 규모가 4000억 위안을 돌파하며 급성장"
      },
      {
        title: "生鲜电商平台加码预制菜业务",
        date: "2024-09-25",
        source: "经济日报",
        summary: "신선식품 전자상거래 플랫폼들이 조리식품 사업에 대대적 투자"
      },
      {
        title: "预制菜进校园引发热议",
        date: "2024-09-20",
        source: "人民日报",
        summary: "조리식품의 학교 급식 도입이 학부모들 사이에서 뜨거운 논쟁 야기"
      },
      {
        title: "传统餐饮企业布局预制菜赛道",
        date: "2024-09-15",
        source: "中国食品报",
        summary: "전통 외식업체들이 조리식품 시장 진출로 새로운 성장 동력 모색"
      }
    ],
    "Germany": [
      {
        title: "Deutsche Meal-Kit-Anbieter expandieren europaweit",
        date: "2024-09-28",
        source: "Handelsblatt",
        summary: "독일 밀키트 업체들이 유럽 전역으로 사업 확장하며 시장 선점 경쟁"
      },
      {
        title: "Nachhaltigkeit wird zum Schlüsselfaktor",
        date: "2024-09-25",
        source: "Lebensmittel Zeitung",
        summary: "지속가능성이 독일 밀키트 시장의 핵심 요소로 부상"
      },
      {
        title: "Bio-Meal-Kits gewinnen an Popularität",
        date: "2024-09-20",
        source: "Öko-Test",
        summary: "유기농 밀키트가 건강 의식 증가로 독일에서 인기 급상승"
      },
      {
        title: "Digitalisierung verändert Essgewohnheiten",
        date: "2024-09-15",
        source: "Frankfurter Allgemeine",
        summary: "디지털화가 독일인들의 식습관을 변화시키며 밀키트 수요 증가"
      }
    ],
    "United Kingdom": [
      {
        title: "UK Meal Kit Market Shows Resilience Post-Brexit",
        date: "2024-09-28",
        source: "The Guardian",
        summary: "영국 밀키트 시장이 브렉시트 이후에도 회복력을 보이며 성장 지속"
      },
      {
        title: "Gousto Reports Record Customer Growth",
        date: "2024-09-25",
        source: "Financial Times",
        summary: "구스토가 기록적인 고객 증가를 보고하며 영국 밀키트 시장 선도"
      },
      {
        title: "Plant-Based Meal Kits Gain Traction",
        date: "2024-09-20",
        source: "BBC News",
        summary: "식물성 밀키트가 환경 의식 증가로 영국에서 주목받는 트렌드"
      },
      {
        title: "Cost-of-Living Crisis Impacts Food Choices",
        date: "2024-09-15",
        source: "The Telegraph",
        summary: "생활비 위기가 영국인들의 식품 선택에 영향을 미치며 밀키트 수요 변화"
      }
    ],
    "Australia": [
      {
        title: "Australian Meal Kit Market Adapts to Local Tastes",
        date: "2024-09-28",
        source: "Sydney Morning Herald",
        summary: "호주 밀키트 시장이 현지 입맛에 맞춘 제품 개발로 차별화 전략"
      },
      {
        title: "HelloFresh Australia Expands Regional Delivery",
        date: "2024-09-25",
        source: "Australian Financial Review",
        summary: "헬로프레시 호주가 지역 배송 서비스 확대로 시장 점유율 확대"
      },
      {
        title: "Sustainable Packaging Becomes Priority",
        date: "2024-09-20",
        source: "The Age",
        summary: "지속가능한 포장재가 호주 밀키트 업계의 우선순위로 부상"
      },
      {
        title: "Indigenous Ingredients Featured in Meal Kits",
        date: "2024-09-15",
        source: "ABC News",
        summary: "원주민 전통 식재료를 활용한 밀키트가 호주에서 새로운 트렌드"
      }
    ],
    "Canada": [
      {
        title: "Canadian Meal Kit Companies Focus on Local Sourcing",
        date: "2024-09-28",
        source: "Globe and Mail",
        summary: "캐나다 밀키트 회사들이 지역 식재료 조달에 집중하며 품질 차별화"
      },
      {
        title: "Chefs Plate Introduces Bilingual Service",
        date: "2024-09-25",
        source: "National Post",
        summary: "셰프스 플레이트가 이중언어 서비스 도입으로 캐나다 전역 서비스 확대"
      },
      {
        title: "Winter Meal Kits Gain Popularity",
        date: "2024-09-20",
        source: "Toronto Star",
        summary: "겨울철 특화 밀키트가 캐나다에서 계절적 수요 증가로 인기"
      },
      {
        title: "Farm-to-Table Movement Influences Meal Kits",
        date: "2024-09-15",
        source: "CBC News",
        summary: "농장에서 식탁까지 운동이 캐나다 밀키트 업계에 영향을 미치며 트렌드 변화"
      }
    ],
    "Singapore": [
      {
        title: "Singapore Meal Kit Market Embraces Asian Fusion",
        date: "2024-09-28",
        source: "Straits Times",
        summary: "싱가포르 밀키트 시장이 아시아 퓨전 요리로 독특한 포지셔닝 구축"
      },
      {
        title: "Government Supports Food Tech Innovation",
        date: "2024-09-25",
        source: "Channel NewsAsia",
        summary: "싱가포르 정부가 푸드테크 혁신 지원으로 밀키트 산업 육성"
      },
      {
        title: "Halal Meal Kits Cater to Diverse Population",
        date: "2024-09-20",
        source: "Today Online",
        summary: "할랄 밀키트가 다양한 인구 구성을 고려한 싱가포르 시장 맞춤형 서비스"
      },
      {
        title: "Smart Kitchen Integration with Meal Kits",
        date: "2024-09-15",
        source: "Business Times",
        summary: "스마트 키친과 밀키트의 통합이 싱가포르에서 미래형 요리 경험 제공"
      }
    ]
  };

  // 선택된 국가의 뉴스 가져오기
  const getCurrentNews = () => {
    return countryNews[selectedCountry as keyof typeof countryNews] || countryNews["South Korea"];
  };

  const channelDistribution = useMemo(() => {
    const online = filteredData.find(d => d.channel === "Online");
    const offline = filteredData.find(d => d.channel === "Offline");
    
    return [
      { name: "온라인", value: online ? online.orderCount : 0 },
      { name: "오프라인", value: offline ? offline.orderCount : 0 }
    ];
  }, [filteredData]);

  const downloadCSV = () => {
    const csvContent = [
      ["국가", "채널", "판매지수", "검색지수", "주문수", "예측가격"].join(","),
      ...countryComparison.map(country => [
        country.country,
        "통합",
        country.avgSalesIndex,
        country.avgSearchIndex,
        country.totalOrders,
        country.predictedPrice + "원"
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "mealkit_trends_analysis.csv";
    link.click();
  };

  const getMetricLabel = (metric: string) => {
    switch (metric) {
      case "salesIndex": return "판매 지수";
      case "searchIndex": return "검색 지수";
      case "orderCount": return "주문 수";
      default: return metric;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>밀키트 트렌드 분석</CardTitle>
          <CardDescription>국가별 밀키트 판매 및 검색 트렌드 분석</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger>
                <SelectValue placeholder="국가 선택" />
              </SelectTrigger>
              <SelectContent>
                {countries.map(country => (
                  <SelectItem key={country.code} value={country.name}>
                    {country.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger>
                <SelectValue placeholder="지표 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="salesIndex">판매 지수</SelectItem>
                <SelectItem value="searchIndex">검색 지수</SelectItem>
                <SelectItem value="orderCount">주문 수</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedChannel} onValueChange={setSelectedChannel}>
              <SelectTrigger>
                <SelectValue placeholder="채널 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="전체">전체</SelectItem>
                <SelectItem value="Online">온라인</SelectItem>
                <SelectItem value="Offline">오프라인</SelectItem>
              </SelectContent>
            </Select>
            
            <Button onClick={downloadCSV} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              CSV 다운로드
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 주요 지표 카드 */}
        {filteredData.map((data, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                {data.channel === "Online" ? <ShoppingCart className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
                {data.channel === "Online" ? "온라인" : "오프라인"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">판매 지수</span>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="font-bold">{data.salesIndex}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">검색 지수</span>
                  <div className="flex items-center gap-1">
                    <Search className="w-4 h-4 text-blue-500" />
                    <span className="font-bold">{data.searchIndex}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">주문 수</span>
                  <span className="font-bold">{data.orderCount.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 월별 트렌드 */}
        <Card>
          <CardHeader>
            <CardTitle>{getMetricLabel(selectedMetric)} 월별 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey={selectedMetric} 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  name={getMetricLabel(selectedMetric)}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 실시간 뉴스 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              실시간 밀키트 시장 뉴스
            </CardTitle>
            <CardDescription>최신 밀키트 업계 동향 및 시장 분석</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {getCurrentNews().map((news, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm leading-tight">{news.title}</h4>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {countries.find(c => c.name === selectedCountry)?.label || selectedCountry}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{news.summary}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{news.source}</span>
                    <span>•</span>
                    <span>{news.date}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">시장 전망 요약</span>
              </div>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• 글로벌 밀키트 시장: 연평균 12.4% 성장 예상</li>
                <li>• 한국 시장: 2025년 7,253억 원 규모 전망</li>
                <li>• 프리미엄 밀키트 및 유명 셰프 협업 트렌드 확산</li>
                <li>• 고물가 시대 가성비 중심 소비 패턴 강화</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 국가별 비교 및 예측 가격 */}
      <Card>
        <CardHeader>
          <CardTitle>국가별 비교 및 예측 가격</CardTitle>
          <CardDescription>판매 지수와 검색 지수를 기반으로 한 적정 가격 예측</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {countryComparison.map((country, index) => (
              <div key={country.countryCode} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{country.country}</h4>
                  <Badge variant="outline">{country.countryCode}</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">평균 판매지수</span>
                    <span className="font-medium">{country.avgSalesIndex}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">평균 검색지수</span>
                    <span className="font-medium">{country.avgSearchIndex}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">총 주문수</span>
                    <span className="font-medium">{country.totalOrders.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-600 font-medium">예측 가격</span>
                    <span className="font-bold text-green-600">
                      {country.predictedPrice.toLocaleString()}원
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 국가별 판매 지수 비교 차트 */}
      <Card>
        <CardHeader>
          <CardTitle>국가별 판매 지수 비교</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={countryComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="country" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgSalesIndex" fill="#8884d8" name="평균 판매지수" />
              <Bar dataKey="avgSearchIndex" fill="#82ca9d" name="평균 검색지수" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      </div>
  );
};

export default MealkitTrends;