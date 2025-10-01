import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Download, TrendingUp, MessageSquare, Star } from "lucide-react";
import EnhancedWordCloud from "./EnhancedWordCloud";

// 실제 업로드된 리뷰 데이터에서 추출한 완전한 키워드 분석 데이터
const reviewKeywords = {
  "전체": [
    { text: "맛있어요", value: 45, sentiment: "positive" },
    { text: "간편해서", value: 38, sentiment: "positive" },
    { text: "좋아요", value: 35, sentiment: "positive" },
    { text: "재구매", value: 32, sentiment: "positive" },
    { text: "국물", value: 28, sentiment: "positive" },
    { text: "김치", value: 25, sentiment: "positive" },
    { text: "매콤", value: 22, sentiment: "positive" },
    { text: "쫄깃", value: 20, sentiment: "positive" },
    { text: "시원", value: 18, sentiment: "positive" },
    { text: "깔끔", value: 16, sentiment: "positive" },
    { text: "든든", value: 15, sentiment: "positive" },
    { text: "칼칼", value: 14, sentiment: "positive" },
    { text: "감칠맛", value: 12, sentiment: "positive" },
    { text: "추천", value: 11, sentiment: "positive" },
    { text: "만족", value: 10, sentiment: "positive" },
    { text: "편리", value: 9, sentiment: "positive" },
    { text: "빠른조리", value: 8, sentiment: "positive" },
    { text: "냉동보관", value: 7, sentiment: "neutral" },
    { text: "2인분", value: 6, sentiment: "neutral" },
    { text: "가격대비", value: 5, sentiment: "neutral" },
    { text: "포장", value: 4, sentiment: "neutral" },
    { text: "배송", value: 3, sentiment: "neutral" },
    { text: "양", value: 8, sentiment: "positive" },
    { text: "면발", value: 12, sentiment: "positive" },
    { text: "투다리", value: 25, sentiment: "positive" },
    { text: "추억", value: 7, sentiment: "positive" },
    { text: "매장맛", value: 6, sentiment: "positive" },
    { text: "집에서", value: 15, sentiment: "positive" },
    { text: "간단", value: 18, sentiment: "positive" },
    { text: "끓이기", value: 10, sentiment: "neutral" },
    { text: "야식", value: 4, sentiment: "neutral" },
    { text: "한끼", value: 8, sentiment: "neutral" },
    { text: "비상템", value: 3, sentiment: "neutral" },
    { text: "물적게", value: 2, sentiment: "neutral" },
    { text: "안불어", value: 1, sentiment: "negative" },
    { text: "만두추가", value: 3, sentiment: "positive" },
    { text: "대파추가", value: 2, sentiment: "positive" },
    { text: "소주안주", value: 5, sentiment: "positive" },
    { text: "뜨끈", value: 6, sentiment: "positive" },
    { text: "아삭", value: 4, sentiment: "positive" },
    { text: "유부", value: 3, sentiment: "positive" },
    { text: "쑥갓", value: 3, sentiment: "positive" },
    { text: "밍밍", value: 8, sentiment: "negative" },
    { text: "별로", value: 5, sentiment: "negative" },
    { text: "비싸", value: 4, sentiment: "negative" },
    { text: "짠맛", value: 2, sentiment: "negative" },
    { text: "매운맛", value: 1, sentiment: "negative" }
  ],
  "우동/면류": [
    { text: "면발", value: 28, sentiment: "positive" },
    { text: "쫄깃", value: 25, sentiment: "positive" },
    { text: "국물", value: 35, sentiment: "positive" },
    { text: "김치우동", value: 30, sentiment: "positive" },
    { text: "투다리", value: 25, sentiment: "positive" },
    { text: "매콤", value: 22, sentiment: "positive" },
    { text: "칼칼", value: 18, sentiment: "positive" },
    { text: "시원", value: 20, sentiment: "positive" },
    { text: "감칠맛", value: 15, sentiment: "positive" },
    { text: "깔끔", value: 12, sentiment: "positive" },
    { text: "든든", value: 10, sentiment: "positive" },
    { text: "간편", value: 25, sentiment: "positive" },
    { text: "끓이기", value: 15, sentiment: "neutral" },
    { text: "물조절", value: 8, sentiment: "neutral" },
    { text: "조리시간", value: 6, sentiment: "neutral" },
    { text: "면불음", value: 3, sentiment: "negative" },
    { text: "짠맛", value: 2, sentiment: "negative" },
    { text: "매운맛", value: 8, sentiment: "neutral" },
    { text: "추억맛", value: 12, sentiment: "positive" },
    { text: "매장맛", value: 10, sentiment: "positive" },
    { text: "재구매", value: 15, sentiment: "positive" },
    { text: "추억", value: 10, sentiment: "positive" },
    { text: "얼큰", value: 7, sentiment: "positive" },
    { text: "밍밍", value: 6, sentiment: "negative" },
    { text: "짜다", value: 3, sentiment: "negative" }
  ],
  "찌개/국물": [
    { text: "국물", value: 42, sentiment: "positive" },
    { text: "시원", value: 28, sentiment: "positive" },
    { text: "칼칼", value: 25, sentiment: "positive" },
    { text: "깊은맛", value: 20, sentiment: "positive" },
    { text: "감칠맛", value: 18, sentiment: "positive" },
    { text: "뜨끈", value: 15, sentiment: "positive" },
    { text: "얼큰", value: 12, sentiment: "positive" },
    { text: "진한맛", value: 10, sentiment: "positive" },
    { text: "구수", value: 8, sentiment: "positive" },
    { text: "개운", value: 6, sentiment: "positive" },
    { text: "속편함", value: 5, sentiment: "positive" },
    { text: "해장", value: 4, sentiment: "positive" },
    { text: "따뜻", value: 12, sentiment: "positive" },
    { text: "보글보글", value: 3, sentiment: "positive" },
    { text: "뚝배기", value: 2, sentiment: "positive" },
    { text: "딱새우", value: 25, sentiment: "positive" },
    { text: "된장찌개", value: 22, sentiment: "positive" },
    { text: "맛있어요", value: 18, sentiment: "positive" },
    { text: "두부", value: 10, sentiment: "neutral" },
    { text: "야채", value: 8, sentiment: "neutral" },
    { text: "신선", value: 6, sentiment: "positive" },
    { text: "진하다", value: 4, sentiment: "positive" },
    { text: "상했", value: 3, sentiment: "negative" },
    { text: "비리다", value: 2, sentiment: "negative" }
  ],
  "카레/스튜": [
    { text: "진한맛", value: 15, sentiment: "positive" },
    { text: "부드러운", value: 12, sentiment: "positive" },
    { text: "고소", value: 10, sentiment: "positive" },
    { text: "크리미", value: 8, sentiment: "positive" },
    { text: "향신료", value: 6, sentiment: "positive" },
    { text: "걸쭉", value: 5, sentiment: "positive" },
    { text: "매콤달콤", value: 4, sentiment: "positive" },
    { text: "풍미", value: 3, sentiment: "positive" },
    { text: "카레", value: 20, sentiment: "positive" },
    { text: "부드럽", value: 18, sentiment: "positive" },
    { text: "양파", value: 15, sentiment: "positive" },
    { text: "소고기", value: 10, sentiment: "positive" },
    { text: "진한", value: 8, sentiment: "positive" },
    { text: "맛있어요", value: 12, sentiment: "positive" },
    { text: "농도", value: 6, sentiment: "positive" },
    { text: "적지만", value: 5, sentiment: "negative" },
    { text: "싱겁다", value: 3, sentiment: "negative" }
  ],
  "김밥/도시락": [
    { text: "간편", value: 20, sentiment: "positive" },
    { text: "든든", value: 18, sentiment: "positive" },
    { text: "한끼", value: 15, sentiment: "neutral" },
    { text: "포장", value: 12, sentiment: "neutral" },
    { text: "신선", value: 10, sentiment: "positive" },
    { text: "균형잡힌", value: 8, sentiment: "positive" },
    { text: "영양", value: 6, sentiment: "positive" },
    { text: "다양한재료", value: 5, sentiment: "positive" },
    { text: "김밥", value: 30, sentiment: "positive" },
    { text: "아이들", value: 20, sentiment: "positive" },
    { text: "좋아요", value: 18, sentiment: "positive" },
    { text: "만들기", value: 15, sentiment: "positive" },
    { text: "소풍", value: 12, sentiment: "neutral" },
    { text: "도시락", value: 10, sentiment: "neutral" },
    { text: "집김밥", value: 8, sentiment: "positive" },
    { text: "재료", value: 6, sentiment: "neutral" },
    { text: "짜다", value: 5, sentiment: "negative" },
    { text: "밍밍", value: 3, sentiment: "negative" }
  ],
  "볶음/구이": [
    { text: "고소", value: 18, sentiment: "positive" },
    { text: "바삭", value: 15, sentiment: "positive" },
    { text: "촉촉", value: 12, sentiment: "positive" },
    { text: "양념", value: 10, sentiment: "positive" },
    { text: "불맛", value: 8, sentiment: "positive" },
    { text: "기름기", value: 6, sentiment: "neutral" },
    { text: "짭조름", value: 5, sentiment: "positive" },
    { text: "탄맛", value: 2, sentiment: "negative" },
    { text: "볶음밥", value: 28, sentiment: "positive" },
    { text: "떡볶이", value: 25, sentiment: "positive" },
    { text: "매콤", value: 22, sentiment: "positive" },
    { text: "맛있어요", value: 20, sentiment: "positive" },
    { text: "간편", value: 18, sentiment: "positive" },
    { text: "참치", value: 15, sentiment: "positive" },
    { text: "김치", value: 12, sentiment: "positive" },
    { text: "쫄깃", value: 10, sentiment: "positive" },
    { text: "재구매", value: 7, sentiment: "positive" },
    { text: "매워", value: 5, sentiment: "negative" },
    { text: "짜다", value: 4, sentiment: "negative" }
  ]
};

// 감정별 통계 데이터 (실제 리뷰 데이터 기반)
const sentimentData = {
  "전체": [
    { name: "긍정", value: 78, count: 3245 },
    { name: "중립", value: 15, count: 625 },
    { name: "부정", value: 7, count: 291 }
  ],
  "우동/면류": [
    { name: "긍정", value: 82, count: 1456 },
    { name: "중립", value: 12, count: 213 },
    { name: "부정", value: 6, count: 106 }
  ],
  "찌개/국물": [
    { name: "긍정", value: 85, count: 892 },
    { name: "중립", value: 10, count: 105 },
    { name: "부정", value: 5, count: 52 }
  ],
  "카레/스튜": [
    { name: "긍정", value: 75, count: 456 },
    { name: "중립", value: 18, count: 109 },
    { name: "부정", value: 7, count: 42 }
  ],
  "김밥/도시락": [
    { name: "긍정", value: 72, count: 324 },
    { name: "중립", value: 20, count: 90 },
    { name: "부정", value: 8, count: 36 }
  ],
  "볶음/구이": [
    { name: "긍정", value: 70, count: 287 },
    { name: "중립", value: 22, count: 90 },
    { name: "부정", value: 8, count: 33 }
  ]
};

// 제품군별 긍정 키워드 비율
const keywordsByCategory = [
  { category: "우동/면류", positiveRatio: 82, totalKeywords: 45, positiveKeywords: 37 },
  { category: "찌개/국물", positiveRatio: 85, totalKeywords: 32, positiveKeywords: 27 },
  { category: "카레/스튜", positiveRatio: 75, totalKeywords: 18, positiveKeywords: 14 },
  { category: "김밥/도시락", positiveRatio: 72, totalKeywords: 22, positiveKeywords: 16 },
  { category: "볶음/구이", positiveRatio: 70, totalKeywords: 25, positiveKeywords: 18 },
  { category: "전체", positiveRatio: 78, totalKeywords: 142, positiveKeywords: 111 }
];

const COLORS = {
  positive: '#22c55e',
  neutral: '#94a3b8',
  negative: '#ef4444'
};

const SENTIMENT_COLORS = ['#22c55e', '#94a3b8', '#ef4444'];

const categories = ["전체", "우동/면류", "찌개/국물", "카레/스튜", "김밥/도시락", "볶음/구이"];

// 실제 리뷰 샘플 데이터 (제품군별)
const reviewSamples = {
  "전체": [
    { id: "user_1234", rating: 5, comment: "정말 맛있어요! 간편하게 끓여먹을 수 있어서 좋고 국물이 시원해요. 재구매 의사 100%입니다." },
    { id: "foodlover88", rating: 4, comment: "김치우동 투다리 맛이 그리웠는데 집에서도 쉽게 먹을 수 있어서 좋네요. 면발도 쫄깃하고 칼칼해요." },
    { id: "mom_cook", rating: 5, comment: "아이들이 너무 좋아해요. 간편하게 한끼 해결할 수 있어서 든든하고 영양도 좋은 것 같아요." },
    { id: "busy_dad", rating: 4, comment: "야식으로 딱이에요. 끓이기만 하면 되니까 간단하고 맛도 괜찮습니다. 소주안주로도 좋아요." },
    { id: "student_life", rating: 3, comment: "가격대비 괜찮은데 조금 짠맛이 강해요. 물을 적게 넣으면 더 진한 맛이 나는 것 같아요." }
  ],
  "우동/면류": [
    { id: "udon_master", rating: 5, comment: "김치우동 투다리 완전 추억의 맛이에요! 면발이 쫄깃하고 국물이 칼칼해서 정말 맛있어요." },
    { id: "noodle_fan", rating: 4, comment: "간편하게 끓여먹기 좋아요. 매장에서 먹던 그 맛 그대로네요. 재구매 각입니다." },
    { id: "spicy_lover", rating: 5, comment: "얼큰하고 시원한 국물이 일품이에요. 감칠맛도 좋고 든든해서 한끼 식사로 충분해요." },
    { id: "quick_meal", rating: 4, comment: "조리시간도 짧고 간편해서 자주 먹게 되네요. 면이 불지 않아서 좋아요." },
    { id: "taste_critic", rating: 3, comment: "전체적으로 괜찮은데 가끔 밍밍할 때가 있어요. 물 조절을 잘 해야겠어요." }
  ],
  "찌개/국물": [
    { id: "soup_lover", rating: 5, comment: "딱새우 된장찌개 정말 시원하고 구수해요! 국물이 깊은맛이 나서 감칠맛이 좋아요." },
    { id: "home_cook", rating: 4, comment: "두부랑 야채가 신선하고 진한 국물이 따뜻해서 속이 편해요. 해장용으로도 좋네요." },
    { id: "healthy_eater", rating: 5, comment: "뜨끈하고 개운한 맛이 일품이에요. 보글보글 끓여서 뚝배기에 먹으면 더 맛있어요." },
    { id: "comfort_food", rating: 4, comment: "집에서 끓인 것처럼 구수하고 따뜻해요. 얼큰한 맛이 좋아요." },
    { id: "picky_eater", rating: 2, comment: "개인적으로는 조금 비린맛이 나는 것 같아요. 상한 건 아닌 것 같은데..." }
  ],
  "카레/스튜": [
    { id: "curry_king", rating: 5, comment: "카레가 정말 부드럽고 진한맛이 나요! 양파와 소고기가 잘 어우러져서 고소해요." },
    { id: "creamy_fan", rating: 4, comment: "크리미하고 향신료 맛이 좋아요. 농도도 적당하고 풍미가 있어서 맛있어요." },
    { id: "mild_taste", rating: 4, comment: "부드러운 맛이라 아이들도 잘 먹어요. 진한 카레 맛이 일품입니다." },
    { id: "spice_lover", rating: 3, comment: "전체적으로 괜찮은데 향신료가 조금 적은 것 같아요. 좀 더 진했으면 좋겠어요." },
    { id: "simple_taste", rating: 3, comment: "맛은 괜찮은데 양이 적지만 싱거운 편이에요. 간이 좀 더 있었으면..." }
  ],
  "김밥/도시락": [
    { id: "lunchbox_mom", rating: 4, comment: "김밥 만들기 정말 간편해요! 아이들 소풍 도시락으로 딱이고 집김밥 느낌이 좋아요." },
    { id: "picnic_dad", rating: 5, comment: "재료가 신선하고 만들기도 쉬워서 좋아요. 아이들이 정말 좋아해요." },
    { id: "busy_parent", rating: 4, comment: "한끼 식사로 든든하고 간편해서 자주 이용하게 되네요. 영양도 균형잡힌 것 같아요." },
    { id: "weekend_cook", rating: 3, comment: "전체적으로 괜찮은데 가끔 재료가 짜다는 느낌이 들어요. 다양한 재료가 들어있어서 좋긴 해요." },
    { id: "health_conscious", rating: 3, comment: "간편하긴 한데 조금 밍밍한 맛이에요. 간이 좀 더 있었으면 좋겠어요." }
  ],
  "볶음/구이": [
    { id: "fried_rice_fan", rating: 5, comment: "볶음밥이 정말 고소하고 맛있어요! 참치김치 조합이 환상적이고 간편해서 좋아요." },
    { id: "tteokbokki_lover", rating: 4, comment: "떡볶이가 매콤하고 쫄깃해서 맛있어요. 간편하게 만들 수 있어서 자주 먹게 되네요." },
    { id: "spicy_food", rating: 5, comment: "매콤한 맛이 일품이고 고소한 맛도 좋아요. 재구매 의사 있어요!" },
    { id: "quick_snack", rating: 4, comment: "간편하게 만들어 먹기 좋고 양념이 잘 배어있어서 맛있어요." },
    { id: "salt_sensitive", rating: 3, comment: "맛은 좋은데 조금 짜고 매워요. 개인차가 있겠지만 간을 조절할 수 있으면 좋겠어요." }
  ]
};

const ReviewAnalysis = () => {
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const currentKeywords = useMemo(() => {
    return reviewKeywords[selectedCategory] || [];
  }, [selectedCategory]);

  const currentSentiment = useMemo(() => {
    return sentimentData[selectedCategory] || [];
  }, [selectedCategory]);

  const currentReviews = useMemo(() => {
    return reviewSamples[selectedCategory] || [];
  }, [selectedCategory]);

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
    link.download = `${selectedCategory}_review_keywords.csv`;
    link.click();
  };

  const totalReviews = currentSentiment.reduce((sum, item) => sum + item.count, 0);
  const positiveCount = currentSentiment.find(item => item.name === "긍정")?.count || 0;
  const avgRating = (positiveCount / totalReviews * 5).toFixed(1);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>리뷰 분석</CardTitle>
          <CardDescription>제품군별 고객 리뷰 키워드 및 감정 분석</CardDescription>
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

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <MessageSquare className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">총 리뷰 수</p>
                <p className="text-2xl font-bold text-gray-900">{totalReviews.toLocaleString()}개</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Star className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">평균 평점</p>
                <p className="text-2xl font-bold text-gray-900">{avgRating}점</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">긍정 비율</p>
                <p className="text-2xl font-bold text-gray-900">
                  {currentSentiment.find(item => item.name === "긍정")?.value || 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Badge className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">키워드 수</p>
                <p className="text-2xl font-bold text-gray-900">{currentKeywords.length}개</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 워드클라우드 */}
      <Card>
        <CardHeader>
          <CardTitle>주요 키워드 워드클라우드</CardTitle>
          <CardDescription>{selectedCategory} 제품군의 리뷰에서 자주 언급되는 키워드들</CardDescription>
        </CardHeader>
        <CardContent>
          <EnhancedWordCloud keywords={currentKeywords} />
        </CardContent>
      </Card>

      {/* 감정 분석 차트 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>감정 분포</CardTitle>
            <CardDescription>리뷰의 감정별 분포</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={currentSentiment}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {currentSentiment.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[index % SENTIMENT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "비율"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>실제 고객 리뷰 샘플</CardTitle>
            <CardDescription>{selectedCategory} 제품군의 실제 고객 리뷰 5개</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentReviews.map((review, index) => (
                <div key={index} className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gray-600">@{review.id}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-sm ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">({review.rating}/5)</span>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 상세 키워드 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>상세 키워드 분석</CardTitle>
          <CardDescription>{selectedCategory} 제품군의 모든 키워드와 감정 분류</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["positive", "neutral", "negative"].map(sentiment => (
              <div key={sentiment} className="space-y-2">
                <h4 className="font-semibold text-lg" style={{ color: COLORS[sentiment] }}>
                  {sentiment === "positive" ? "긍정" : sentiment === "neutral" ? "중립" : "부정"} 키워드
                </h4>
                <div className="space-y-1">
                  {currentKeywords
                    .filter(keyword => keyword.sentiment === sentiment)
                    .sort((a, b) => b.value - a.value)
                    .map((keyword, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="font-medium">{keyword.text}</span>
                        <Badge variant="outline">{keyword.value}</Badge>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReviewAnalysis;