import React, { useMemo } from 'react';
import { Badge } from "@/components/ui/badge";

interface Keyword {
  text: string;
  value: number;
  sentiment: 'positive' | 'neutral' | 'negative';
}

interface EnhancedWordCloudProps {
  keywords: Keyword[];
}

const RAINBOW_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2'
];

const SENTIMENT_COLORS = {
  positive: '#22c55e',
  neutral: '#94a3b8', 
  negative: '#ef4444'
};

const EnhancedWordCloud: React.FC<EnhancedWordCloudProps> = ({ keywords = [] }) => {
  const processedKeywords = useMemo(() => {
    if (!keywords || !Array.isArray(keywords)) return [];
    
    return keywords
      .sort((a, b) => b.value - a.value)
      .slice(0, 25)
      .map((keyword, index) => ({
        ...keyword,
        fontSize: Math.max(24, Math.min(64, keyword.value * 1.8)),
        color: RAINBOW_COLORS[index % RAINBOW_COLORS.length],
        x: Math.random() * 85 + 7.5,
        y: Math.random() * 85 + 7.5,
      }));
  }, [keywords]);

  const stats = useMemo(() => {
    if (!keywords || !Array.isArray(keywords)) return { positive: 0, neutral: 0, negative: 0, total: 0 };
    
    const positive = keywords.filter(k => k.sentiment === 'positive').length;
    const neutral = keywords.filter(k => k.sentiment === 'neutral').length;
    const negative = keywords.filter(k => k.sentiment === 'negative').length;
    
    return { positive, neutral, negative, total: keywords.length };
  }, [keywords]);

  if (!keywords || !Array.isArray(keywords) || keywords.length === 0) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-gray-50 rounded-lg">
        <p className="text-gray-500">키워드 데이터가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 통계 박스 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{stats.positive}</div>
          <div className="text-sm text-green-700">긍정 키워드</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-600">{stats.neutral}</div>
          <div className="text-sm text-gray-700">중립 키워드</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-red-600">{stats.negative}</div>
          <div className="text-sm text-red-700">부정 키워드</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-blue-700">전체 키워드</div>
        </div>
      </div>

      {/* 워드클라우드 */}
      <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg overflow-hidden">
        <svg width="100%" height="100%" className="absolute inset-0">
          {processedKeywords.map((keyword, index) => (
            <g key={`${keyword.text}-${index}`}>
              <text
                x={`${keyword.x}%`}
                y={`${keyword.y}%`}
                fontSize={keyword.fontSize}
                fill={keyword.color}
                fontWeight="bold"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  cursor: 'pointer',
                  filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.1))',
                }}
                className="hover:opacity-80 transition-opacity"
              >
                {keyword.text}
              </text>
              <circle
                cx={`${keyword.x}%`}
                cy={`${keyword.y + 8}%`}
                r="3"
                fill={SENTIMENT_COLORS[keyword.sentiment]}
                opacity="0.7"
              />
            </g>
          ))}
        </svg>
        
        {/* 범례 */}
        <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-lg shadow-lg">
          <div className="text-xs font-semibold mb-2">감정 분류</div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-xs">긍정</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              <span className="text-xs">중립</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs">부정</span>
            </div>
          </div>
        </div>
      </div>

      {/* 상위 키워드 목록 */}
      <div className="mt-6">
        <h4 className="font-semibold mb-3">상위 키워드 (빈도순)</h4>
        <div className="flex flex-wrap gap-2">
          {processedKeywords.slice(0, 15).map((keyword, index) => (
            <Badge 
              key={`badge-${keyword.text}-${index}`}
              variant="outline" 
              className="text-sm py-1 px-3"
              style={{ 
                borderColor: SENTIMENT_COLORS[keyword.sentiment],
                color: SENTIMENT_COLORS[keyword.sentiment]
              }}
            >
              {keyword.text} ({keyword.value})
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EnhancedWordCloud;