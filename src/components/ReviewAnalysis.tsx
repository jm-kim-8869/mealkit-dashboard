import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Download, MessageCircle, ThumbsUp, ThumbsDown, Minus } from "lucide-react";
import { EnhancedWordCloud } from "./EnhancedWordCloud";

// Rainbow 색상 팔레트
const RAINBOW_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', 
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2',
  '#A3E4D7', '#F9E79F', '#D5A6BD', '#AED6F1', '#A9DFBF'
];

// 확장된 리뷰 키워드 분석 데이터
const reviewKeywords = {
  "전체": [
    { text: "맛있어요", value: 45, sentiment: "positive" },
    { text: "간편하고", value: 38, sentiment: "positive" },
    { text: "좋아요", value: 35, sentiment: "positive" },
    { text: "재구매", value: 28, sentiment: "positive" },
    { text: "추천", value: 25, sentiment: "positive" },
    { text: "국물", value: 22, sentiment: "positive" },
    { text: "김치", value: 20, sentiment: "positive" },
    { text: "아이들", value: 18, sentiment: "neutral" },
    { text: "간단하게", value: 15, sentiment: "positive" },
    { text: "냉동실", value: 12, sentiment: "neutral" },
    { text: "신선", value: 10, sentiment: "positive" },
    { text: "포장", value: 8, sentiment: "neutral" },
    { text: "밍밍", value: 8, sentiment: "negative" },
    { text: "별로", value: 5, sentiment: "negative" },
    { text: "비싸", value: 4, sentiment: "negative" }
  ],
  "우동/면류": [
    { text: "김치우동", value: 35, sentiment: "positive" },
    { text: "투다리", value: 30, sentiment: "positive" },
    { text: "국물", value: 28, sentiment: "positive" },
    { text: "맛있어요", value: 25, sentiment: "positive" },
    { text: "면발", value: 20, sentiment: "positive" },
    { text: "칼칼", value: 18, sentiment: "positive" },
    { text: "재구매", value: 15, sentiment: "positive" },
    { text: "간편", value: 12, sentiment: "positive" },
    { text: "추억", value: 10, sentiment: "positive" },
    { text: "쫄깃", value: 8, sentiment: "positive" },
    { text: "얼큰", value: 7, sentiment: "positive" },
    { text: "밍밍", value: 6, sentiment: "negative" },
    { text: "짜다", value: 3, sentiment: "negative" }
  ],
  "찌개/국물": [
    { text: "딱새우", value: 25, sentiment: "positive" },
    { text: "된장찌개", value: 22, sentiment: "positive" },
    { text: "시원", value: 20, sentiment: "positive" },
    { text: "맛있어요", value: 18, sentiment: "positive" },
    { text: "국물", value: 15, sentiment: "positive" },
    { text: "구수", value: 12, sentiment: "positive" },
    { text: "두부", value: 10, sentiment: "neutral" },
    { text: "야채", value: 8, sentiment: "neutral" },
    { text: "신선", value: 6, sentiment: "positive" },
    { text: "감칠맛", value: 5, sentiment: "positive" },
    { text: "진하다", value: 4, sentiment: "positive" },
    { text: "상했", value: 3, sentiment: "negative" },
    { text: "비리다", value: 2, sentiment: "negative" }
  ],
  "카레/스튜": [
    { text: "카레", value: 20, sentiment: "positive" },
    { text: "부드럽", value: 18, sentiment: "positive" },
    { text: "양파", value: 15, sentiment: "positive" },
    { text: "고소", value: 12, sentiment: "positive" },
    { text: "소고기", value: 10, sentiment: "positive" },
    { text: "진한", value: 8, sentiment: "positive" },
    { text: "맛있어요", value: 12, sentiment: "positive" },
    { text: "농도", value: 6, sentiment: "positive" },
    { text: "향신료", value: 5, sentiment: "positive" },
    { text: "적지만", value: 5, sentiment: "negative" },
    { text: "싱겁다", value: 3, sentiment: "negative" }
  ],
  "김밥/도시락": [
    { text: "김밥", value: 30, sentiment: "positive" },
    { text: "간편", value: 25, sentiment: "positive" },
    { text: "아이들", value: 20, sentiment: "positive" },
    { text: "좋아요", value: 18, sentiment: "positive" },
    { text: "만들기", value: 15, sentiment: "positive" },
    { text: "소풍", value: 12, sentiment: "neutral" },
    { text: "도시락", value: 10, sentiment: "neutral" },
    { text: "집김밥", value: 8, sentiment: "positive" },
    { text: "재료", value: 6, sentiment: "neutral" },
    { text: "신선", value: 5, sentiment: "positive" },
    { text: "짜다", value: 5, sentiment: "negative" },
    { text: "밍밍", value: 3, sentiment: "negative" }
  ],
  "볶음/구이": [
    { text: "볶음밥", value: 28, sentiment: "positive" },
    { text: "떡볶이", value: 25, sentiment: "positive" },
    { text: "매콤", value: 22, sentiment: "positive" },
    { text: "맛있어요", value: 20, sentiment: "positive" },
    { text: "간편", value: 18, sentiment: "positive" },
    { text: "참치", value: 15, sentiment: "positive" },
    { text: "김치", value: 12, sentiment: "positive" },
    { text: "쫄깃", value: 10, sentiment: "positive" },
    { text: "고소", value: 8, sentiment: "positive" },
    { text: "재구매", value: 7, sentiment: "positive" },
    { text: "매워", value: 5, sentiment: "negative" },
    { text: "짜다", value: 4, sentiment: "negative" }
  ]
};

const sentimentData = {
  "전체": [
    { name: "긍정", value: 78, count: 234 },
    { name: "중립", value: 15, count: 45 },
    { name: "부정", value: 7, count: 21 }
  ],
  "우동/면류": [
    { name: "긍정", value: 81, count: 78 },
    { name: "중립", value: 15, count: 14 },
    { name: "부정", value: 4, count: 4 }
  ],
  "찌개/국물": [
    { name: "긍정", value: 80, count: 24 },
    { name: "중립", value: 17, count: 5 },
    { name: "부정", value: 3, count: 1 }
  ],
  "카레/스튜": [
    { name: "긍정", value: 78, count: 7 },
    { name: "중립", value: 22, count: 2 },
    { name: "부정", value: 0, count: 0 }
  ],
  "김밥/도시락": [
    { name: "긍정", value: 59, count: 45 },
    { name: "중립", value: 37, count: 28 },
    { name: "부정", value: 4, count: 3 }
  ],
  "볶음/구이": [
    { name: "긍정", value: 85, count: 67 },
    { name: "중립", value: 12, count: 9 },
    { name: "부정", value: 3, count: 2 }
  ]
};

const COLORS = {
  positive: '#22c55e',
  neutral: '#94a3b8',
  negative: '#ef4444'
};

const SENTIMENT_COLORS = ['#22c55e', '#94a3b8', '#ef4444'];

const categories = ["전체", "우동/면류", "찌개/국물", "카레/스튜", "김밥/도시락", "볶음/구이"];

// 커스텀 워드클라우드 컴포넌트
const CustomWordCloud = ({ words }: { words: any[] }) => {
  const getRandomPosition = (index: number, total: number) => {
    // 더 자유로운 배치를 위한 랜덤 위치 계산
    const angle = (index / total) * 2 * Math.PI + Math.random() * 0.5;
    const radius = 50 + Math.random() * 100;
    const x = 50 + Math.cos(angle) * radius * 0.3;
    const y = 50 + Math.sin(angle) * radius * 0.3;
    
    return {
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(10, Math.min(90, y))
    };
  };

  const getFontSize = (value: number, maxValue: number) => {
    const minSize = 14;
    const maxSize = 32;
    return minSize + (value / maxValue) * (maxSize - minSize);
  };

  const maxValue = Math.max(...words.map(w => w.value));

  return (
    <div className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg overflow-hidden">
      {words.map((word, index) => {
        const position = getRandomPosition(index, words.length);
        const fontSize = getFontSize(word.value, maxValue);
        const color = RAINBOW_COLORS[index % RAINBOW_COLORS.length];
        
        return (
          <div
            key={word.text}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 font-bold cursor-pointer hover:scale-110 transition-transform duration-200"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              fontSize: `${fontSize}px`,
              color: color,
              textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}
            title={`${word.text}: ${word.value}회 언급`}
          >
            {word.text}
          </div>
        );
      })}
      
      {/* 범례 */}
      <div className="absolute bottom-2 left-2 bg-white bg-opacity-90 p-2 rounded text-xs">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 bg-green-500 rounded"></div>
          <span>긍정</span>
          <div className="w-2 h-2 bg-gray-400 rounded"></div>
          <span>중립</span>
          <div className="w-2 h-2 bg-red-500 rounded"></div>
          <span>부정</span>
        </div>
        <div className="text-gray-600">크기: 언급 빈도</div>
      </div>
    </div>
  );
};

// 워드클라우드 컴포넌트 (간단한 버전)
const SimpleWordCloud = ({ words }: { words: any[] }) => {
  return (
    <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg min-h-[200px] items-center justify-center">
      {words.map((word, index) => {
        const fontSize = Math.max(12, Math.min(32, word.value / 2 + 12));
        const color = COLORS[word.sentiment as keyof typeof COLORS];
        
        return (
          <span
            key={index}
            className="inline-block px-2 py-1 rounded transition-transform hover:scale-110"
            style={{
              fontSize: `${fontSize}px`,
              color: color,
              fontWeight: word.value > 20 ? 'bold' : 'normal'
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};

const ReviewAnalysis = () => {
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const currentKeywords = useMemo(() => {
    return reviewKeywords[selectedCategory as keyof typeof reviewKeywords] || [];
  }, [selectedCategory]);

  const currentSentiment = useMemo(() => {
    return sentimentData[selectedCategory as keyof typeof sentimentData] || [];
  }, [selectedCategory]);

  const keywordsByCategory = useMemo(() => {
    return categories.slice(1).map(category => {
      const keywords = reviewKeywords[category as keyof typeof reviewKeywords] || [];
      const positiveCount = keywords.filter(k => k.sentiment === "positive").length;
      const negativeCount = keywords.filter(k => k.sentiment === "negative").length;
      const totalKeywords = keywords.length;
      
      return {
        category,
        positiveCount,
        negativeCount,
        totalKeywords,
        positiveRatio: Math.round((positiveCount / totalKeywords) * 100)
      };
    });
  }, []);

  const downloadCSV = () => {
    const csvContent = [
      ["키워드", "빈도", "감정"].join(","),
      ...currentKeywords.map(keyword => [
        keyword.text,
        keyword.value,
        keyword.sentiment
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `review_analysis_${selectedCategory}.csv`;
    link.click();
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "긍정":
        return <ThumbsUp className="w-4 h-4 text-green-500" />;
      case "부정":
        return <ThumbsDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>리뷰 분석</CardTitle>
          <CardDescription>제품별 고객 리뷰의 감정 분석 및 주요 키워드 추출</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6">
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
        {/* 감정 분석 파이 차트 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              감정 분석 분포
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={currentSentiment}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {currentSentiment.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value}%`, name]} />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="mt-4 space-y-2">
              {currentSentiment.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    {getSentimentIcon(item.name)}
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">{item.count}개</span>
                    <span className="text-sm text-gray-600 ml-1">({item.value}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 제품군별 긍정 비율 */}
        <Card>
          <CardHeader>
            <CardTitle>제품군별 긍정 키워드 비율</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={keywordsByCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "긍정 비율"]} />
                <Bar dataKey="positiveRatio" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 워드클라우드 */}
      <Card>
        <CardHeader>
          <CardTitle>주요 키워드 워드클라우드</CardTitle>
          <CardDescription>
            {selectedCategory} 제품군의 리뷰에서 추출한 주요 키워드들
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EnhancedWordCloud words={currentKeywords} />
          
          <div className="mt-4 flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>긍정</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-gray-400 rounded"></div>
              <span>중립</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>부정</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 키워드 상세 분석 */}
      <Card>
        <CardHeader>
          <CardTitle>키워드 상세 분석</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentKeywords.map((keyword, index) => (
              <div key={index} className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{keyword.text}</span>
                  <Badge 
                    variant={
                      keyword.sentiment === "positive" ? "default" :
                      keyword.sentiment === "negative" ? "destructive" : "secondary"
                    }
                  >
                    {keyword.sentiment === "positive" ? "긍정" :
                     keyword.sentiment === "negative" ? "부정" : "중립"}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{
                        width: `${Math.min(100, (keyword.value / 45) * 100)}%`,
                        backgroundColor: COLORS[keyword.sentiment as keyof typeof COLORS]
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium">{keyword.value}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 제품군별 키워드 통계 */}
      <Card>
        <CardHeader>
          <CardTitle>제품군별 키워드 통계</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">제품군</th>
                  <th className="text-center p-2">총 키워드</th>
                  <th className="text-center p-2">긍정 키워드</th>
                  <th className="text-center p-2">부정 키워드</th>
                  <th className="text-center p-2">긍정 비율</th>
                </tr>
              </thead>
              <tbody>
                {keywordsByCategory.map((category, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{category.category}</td>
                    <td className="text-center p-2">{category.totalKeywords}</td>
                    <td className="text-center p-2 text-green-600">{category.positiveCount}</td>
                    <td className="text-center p-2 text-red-600">{category.negativeCount}</td>
                    <td className="text-center p-2">
                      <Badge variant="outline">{category.positiveRatio}%</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReviewAnalysis;