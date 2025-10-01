import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, ExternalLink, Globe } from "lucide-react";

// 수출 요구사항 데이터
const exportRequirementsData = [
  {
    country: "중국",
    countryCode: "CN",
    requirements: [
      {
        authority: "국가시장감독관리총국(SAMR)",
        category: "시설등록",
        requirement: "해외 생산시설 사전 등록 및 승인 필요",
        authorityUrl: "https://cifer.singlewindow.cn/",
        referenceUrl: "https://www.fas.usda.gov/data/china-administrative-measures-import-and-export-food-safety"
      },
      {
        authority: "해관총서(GACC)",
        category: "인증",
        requirement: "HACCP 또는 이에 상응하는 식품안전관리시스템 인증 필수",
        authorityUrl: "http://www.gacc.gov.cn/",
        referenceUrl: "https://www.chinalawtranslate.com/en/food-safety-law-of-the-prc/"
      },
      {
        authority: "국가시장감독관리총국(SAMR)",
        category: "라벨링",
        requirement: "중국어 라벨링 의무 (원산지 표시 포함)",
        authorityUrl: "https://cifer.singlewindow.cn/",
        referenceUrl: "https://www.fas.usda.gov/data/china-administrative-measures-import-and-export-food-safety"
      }
    ]
  },
  {
    country: "일본",
    countryCode: "JP",
    requirements: [
      {
        authority: "후생노동성(MHLW)",
        category: "수입신고",
        requirement: "후생노동성 지정 양식으로 수입 전 신고 필수",
        authorityUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html",
        referenceUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html"
      },
      {
        authority: "후생노동성(MHLW)",
        category: "분석증명서",
        requirement: "수출국 공인기관 발행 성분분석 증명서 제출",
        authorityUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html",
        referenceUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html"
      }
    ]
  },
  {
    country: "유럽연합",
    countryCode: "EU",
    requirements: [
      {
        authority: "유럽 식품안전청(EFSA)",
        category: "HACCP",
        requirement: "1차 생산 이후 모든 식품사업자 HACCP 기반 절차 의무",
        authorityUrl: "https://www.efsa.europa.eu/",
        referenceUrl: "https://www.cbi.eu/market-information/processed-fruit-vegetables-edible-nuts/buyer-requirements"
      },
      {
        authority: "각국 관할당국",
        category: "추적가능성",
        requirement: "전체 공급망 추적 시스템 구축 및 운영 의무",
        authorityUrl: "",
        referenceUrl: "https://www.cbi.eu/market-information/processed-fruit-vegetables-edible-nuts/buyer-requirements"
      }
    ]
  },
  {
    country: "싱가포르",
    countryCode: "SG",
    requirements: [
      {
        authority: "식품청(SFA)",
        category: "업체등록",
        requirement: "SFA에 업체 등록 및 등록번호 취득 필수",
        authorityUrl: "https://www.sfa.gov.sg/food-import-export/commercial-food-imports",
        referenceUrl: "https://www.customs.gov.sg/businesses/national-single-window/tradenet/competent-authorities-requirements/sfa-processed-food/"
      }
    ]
  },
  {
    country: "호주",
    countryCode: "AU",
    requirements: [
      {
        authority: "농업수자원환경부(DAWE)",
        category: "수입조건",
        requirement: "생물보안법(2015) 및 수입식품관리법(1992) 준수",
        authorityUrl: "https://bicon.agriculture.gov.au/BiconWeb4.0",
        referenceUrl: "https://www.agriculture.gov.au/agriculture-land/farm-food-drought/food/regulation-safety"
      }
    ]
  },
  {
    country: "캐나다",
    countryCode: "CA",
    requirements: [
      {
        authority: "식품검사청(CFIA)",
        category: "라이선스",
        requirement: "안전한 캐나다 식품 규정(SFCR)에 따른 라이선스 필요",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://inspection.canada.ca/en/importing-food-plants-animals/food-imports/food-specific-requirements"
      }
    ]
  }
];

// 사실적인 세계지도 SVG 컴포넌트
const WorldMapSVG = ({ selectedCountry, onCountryClick }: { selectedCountry: string | null, onCountryClick: (country: string) => void }) => {
  return (
    <div className="w-full h-96 bg-gradient-to-b from-blue-100 to-blue-200 rounded-lg flex items-center justify-center relative overflow-hidden">
      <svg viewBox="0 0 1000 500" className="w-full h-full">
        {/* 배경 (바다) */}
        <rect width="1000" height="500" fill="#e0f2fe" />
        
        {/* 중국 - 더 사실적인 모양 */}
        <path 
          d="M 650 120 L 750 110 L 780 130 L 800 150 L 820 140 L 840 160 L 850 180 L 830 200 L 810 220 L 780 210 L 750 220 L 720 200 L 700 180 L 680 160 L 650 140 Z"
          fill={selectedCountry === "중국" ? "#3b82f6" : "#10b981"}
          className="cursor-pointer hover:fill-blue-400 transition-colors drop-shadow-sm"
          onClick={() => onCountryClick("중국")}
        />
        <text x="750" y="170" textAnchor="middle" className="fill-white text-sm font-bold pointer-events-none drop-shadow">중국</text>
        
        {/* 일본 - 섬나라 형태 */}
        <g onClick={() => onCountryClick("일본")} className="cursor-pointer">
          <ellipse cx="870" cy="180" rx="25" ry="45" 
            fill={selectedCountry === "일본" ? "#3b82f6" : "#10b981"}
            className="hover:fill-blue-400 transition-colors drop-shadow-sm" />
          <ellipse cx="885" cy="160" rx="15" ry="25" 
            fill={selectedCountry === "일본" ? "#3b82f6" : "#10b981"}
            className="hover:fill-blue-400 transition-colors drop-shadow-sm" />
          <ellipse cx="860" cy="220" rx="12" ry="20" 
            fill={selectedCountry === "일본" ? "#3b82f6" : "#10b981"}
            className="hover:fill-blue-400 transition-colors drop-shadow-sm" />
        </g>
        <text x="870" y="185" textAnchor="middle" className="fill-white text-xs font-bold pointer-events-none drop-shadow">일본</text>
        
        {/* 유럽연합 - 유럽 대륙 형태 */}
        <path 
          d="M 450 100 L 520 95 L 550 110 L 570 130 L 560 150 L 540 160 L 510 155 L 480 150 L 460 140 L 440 120 Z"
          fill={selectedCountry === "유럽연합" ? "#3b82f6" : "#10b981"}
          className="cursor-pointer hover:fill-blue-400 transition-colors drop-shadow-sm"
          onClick={() => onCountryClick("유럽연합")}
        />
        <text x="505" y="130" textAnchor="middle" className="fill-white text-sm font-bold pointer-events-none drop-shadow">EU</text>
        
        {/* 싱가포르 - 작은 섬 */}
        <circle 
          cx="750" cy="320" r="8" 
          fill={selectedCountry === "싱가포르" ? "#3b82f6" : "#10b981"}
          className="cursor-pointer hover:fill-blue-400 transition-colors drop-shadow-sm"
          onClick={() => onCountryClick("싱가포르")}
        />
        <text x="750" y="340" textAnchor="middle" className="fill-gray-700 text-xs font-medium pointer-events-none">싱가포르</text>
        
        {/* 호주 - 대륙 형태 */}
        <ellipse 
          cx="820" cy="400" rx="80" ry="50" 
          fill={selectedCountry === "호주" ? "#3b82f6" : "#10b981"}
          className="cursor-pointer hover:fill-blue-400 transition-colors drop-shadow-sm"
          onClick={() => onCountryClick("호주")}
        />
        <text x="820" y="405" textAnchor="middle" className="fill-white text-sm font-bold pointer-events-none drop-shadow">호주</text>
        
        {/* 캐나다 - 북미 상단 */}
        <path 
          d="M 100 60 L 300 50 L 320 70 L 310 90 L 280 100 L 250 95 L 200 90 L 150 85 L 120 80 L 90 70 Z"
          fill={selectedCountry === "캐나다" ? "#3b82f6" : "#10b981"}
          className="cursor-pointer hover:fill-blue-400 transition-colors drop-shadow-sm"
          onClick={() => onCountryClick("캐나다")}
        />
        <text x="210" y="80" textAnchor="middle" className="fill-white text-sm font-bold pointer-events-none drop-shadow">캐나다</text>
        
        {/* 미국 - 북미 하단 */}
        <path 
          d="M 120 100 L 300 95 L 320 120 L 310 150 L 280 160 L 200 155 L 150 150 L 100 140 L 90 120 Z"
          fill="#6b7280"
          className="cursor-pointer hover:fill-gray-500 transition-colors drop-shadow-sm"
        />
        <text x="210" y="130" textAnchor="middle" className="fill-white text-sm font-bold pointer-events-none drop-shadow">미국</text>
        
        {/* 한국 - 반도 형태 */}
        <path 
          d="M 800 160 L 815 155 L 820 170 L 815 185 L 805 190 L 795 185 L 790 170 L 795 160 Z"
          fill="#6b7280"
          className="cursor-pointer hover:fill-gray-500 transition-colors drop-shadow-sm"
        />
        <text x="805" y="175" textAnchor="middle" className="fill-white text-xs font-bold pointer-events-none drop-shadow">한국</text>
        
        {/* 베트남 */}
        <path 
          d="M 720 250 L 730 245 L 735 260 L 740 280 L 735 295 L 725 300 L 715 290 L 710 270 L 715 255 Z"
          fill="#6b7280"
          className="cursor-pointer hover:fill-gray-500 transition-colors drop-shadow-sm"
        />
        <text x="725" y="275" textAnchor="middle" className="fill-white text-xs font-medium pointer-events-none drop-shadow">베트남</text>
        
        {/* 태국 */}
        <path 
          d="M 700 270 L 715 265 L 720 280 L 715 295 L 705 300 L 695 290 L 690 275 Z"
          fill="#6b7280"
          className="cursor-pointer hover:fill-gray-500 transition-colors drop-shadow-sm"
        />
        <text x="705" y="285" textAnchor="middle" className="fill-white text-xs font-medium pointer-events-none drop-shadow">태국</text>
        
        {/* 홍콩 - 작은 점 */}
        <circle cx="780" cy="220" r="4" fill="#6b7280" className="cursor-pointer hover:fill-gray-500 transition-colors" />
        <text x="790" y="225" className="fill-gray-700 text-xs font-medium pointer-events-none">홍콩</text>
      </svg>
      
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-sm text-gray-700 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4" />
          <span className="font-medium">수출 대상국 선택</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-emerald-500 rounded"></div>
            <span>수출 가능</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>선택됨</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gray-500 rounded"></div>
            <span>기타</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExportRequirements = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState("전체");

  const selectedCountryData = useMemo(() => {
    return selectedCountry 
      ? exportRequirementsData.find(data => data.country === selectedCountry)
      : null;
  }, [selectedCountry]);

  const categories = useMemo(() => {
    const allCategories = exportRequirementsData.flatMap(country => 
      country.requirements.map(req => req.category)
    );
    return ["전체", ...Array.from(new Set(allCategories))];
  }, []);

  const filteredRequirements = useMemo(() => {
    if (!selectedCountryData) return [];
    return filterCategory === "전체" 
      ? selectedCountryData.requirements
      : selectedCountryData.requirements.filter(req => req.category === filterCategory);
  }, [selectedCountryData, filterCategory]);

  const downloadCSV = () => {
    if (!selectedCountryData) return;
    
    const csvContent = [
      ["담당기관", "요구사항 분류", "세부 요구사항", "담당부서 URL", "참조 URL"].join(","),
      ...filteredRequirements.map(req => [
        req.authority,
        req.category,
        req.requirement,
        req.authorityUrl,
        req.referenceUrl
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `export_requirements_${selectedCountryData.country}.csv`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>수출 요구사항</CardTitle>
          <CardDescription>국가별 식품 수출 시 필요한 요구사항과 담당기관 정보</CardDescription>
        </CardHeader>
        <CardContent>
          <WorldMapSVG 
            selectedCountry={selectedCountry} 
            onCountryClick={setSelectedCountry}
          />
        </CardContent>
      </Card>

      {selectedCountryData && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {selectedCountryData.country} 수출 요구사항
                <Badge variant="outline">{selectedCountryData.countryCode}</Badge>
              </CardTitle>
              <CardDescription>
                총 {selectedCountryData.requirements.length}개의 요구사항이 있습니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-4">
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="분류 선택" />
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

          <Card>
            <CardHeader>
              <CardTitle>요구사항 상세 정보</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>담당기관</TableHead>
                    <TableHead>분류</TableHead>
                    <TableHead>세부 요구사항</TableHead>
                    <TableHead>링크</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequirements.map((req, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{req.authority}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{req.category}</Badge>
                      </TableCell>
                      <TableCell className="max-w-md">{req.requirement}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {req.authorityUrl && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(req.authorityUrl, '_blank')}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              담당부서
                            </Button>
                          )}
                          {req.referenceUrl && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(req.referenceUrl, '_blank')}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              참조
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      {!selectedCountry && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-gray-500">
              <Globe className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>지도에서 국가를 선택하여 수출 요구사항을 확인하세요</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ExportRequirements;