import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, FileText, Building2, AlertCircle, Download } from "lucide-react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

// 세계 지도 토폴로지 URL (Natural Earth 데이터)
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// 수출 요구사항 데이터 (제품 수 정보 제거)
const exportRequirementsData = [
  {
    country: "중국",
    countryCode: "CN",
    coordinates: [104.1954, 35.8617],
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
        category: "제품등록",
        requirement: "수입식품 사전 신고 및 라벨 승인",
        authorityUrl: "https://www.customs.gov.cn/",
        referenceUrl: "https://www.trade.gov/country-commercial-guides/china-food-and-agricultural-imports"
      },
      {
        authority: "국가위생건강위원회",
        category: "위생허가",
        requirement: "식품 위생 허가증 및 건강증명서",
        authorityUrl: "http://www.nhc.gov.cn/",
        referenceUrl: "https://www.china-briefing.com/news/china-food-safety-law-compliance-guide/"
      }
    ]
  },
  {
    country: "일본",
    countryCode: "JP",
    coordinates: [138.2529, 36.2048],
    requirements: [
      {
        authority: "후생노동성",
        category: "식품위생법",
        requirement: "식품등 수입신고서 및 검역증명서 제출",
        authorityUrl: "https://www.mhlw.go.jp/",
        referenceUrl: "https://www.jetro.go.jp/en/reports/regulations/pdf/foodlaw2020.pdf"
      },
      {
        authority: "농림수산성",
        category: "JAS규격",
        requirement: "일본농림규격(JAS) 적합성 확인",
        authorityUrl: "https://www.maff.go.jp/",
        referenceUrl: "https://www.famic.go.jp/english/jas_kikaku/index.html"
      },
      {
        authority: "소비자청",
        category: "표시기준",
        requirement: "식품표시법에 따른 라벨링 의무",
        authorityUrl: "https://www.caa.go.jp/",
        referenceUrl: "https://www.jetro.go.jp/en/reports/regulations/pdf/foodlabeling2020.pdf"
      }
    ]
  },
  {
    country: "한국",
    countryCode: "KR",
    coordinates: [127.7669, 35.9078],
    requirements: [
      {
        authority: "식품의약품안전처",
        category: "수입신고",
        requirement: "식품등 수입신고 및 안전성 검사",
        authorityUrl: "https://www.mfds.go.kr/",
        referenceUrl: "https://www.mfds.go.kr/brd/m_15/list.do"
      },
      {
        authority: "식품의약품안전처",
        category: "영업허가",
        requirement: "식품제조가공업 영업신고/허가",
        authorityUrl: "https://www.mfds.go.kr/",
        referenceUrl: "https://www.mfds.go.kr/brd/m_15/view.do?seq=43421"
      },
      {
        authority: "식품의약품안전처",
        category: "표시기준",
        requirement: "식품등의 표시·광고에 관한 법률 준수",
        authorityUrl: "https://www.mfds.go.kr/",
        referenceUrl: "https://www.law.go.kr/법령/식품등의표시·광고에관한법률"
      },
      {
        authority: "관세청",
        category: "통관절차",
        requirement: "수입통관 신고 및 관세 납부",
        authorityUrl: "https://www.customs.go.kr/",
        referenceUrl: "https://www.customs.go.kr/kcs/na/ntt/selectNttInfo.do?mi=2891&nttId=2020031800000001395"
      },
      {
        authority: "관세청",
        category: "원산지증명",
        requirement: "원산지증명서 제출 (FTA 적용시)",
        authorityUrl: "https://www.customs.go.kr/",
        referenceUrl: "https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?mi=2891&cntntsId=1436"
      },
      {
        authority: "농림축산식품부",
        category: "검역증명",
        requirement: "식물검역증명서 (농산물 원료 사용시)",
        authorityUrl: "https://www.mafra.go.kr/",
        referenceUrl: "https://www.qia.go.kr/plant/plant_import/plant_import_procedure.jsp"
      },
      {
        authority: "농림축산식품부",
        category: "축산물검역",
        requirement: "축산물 수입위생조건 확인서 (축산물 원료 사용시)",
        authorityUrl: "https://www.mafra.go.kr/",
        referenceUrl: "https://www.qia.go.kr/livestock/livestock_import/livestock_import_procedure.jsp"
      },
      {
        authority: "해양수산부",
        category: "수산물검역",
        requirement: "수산물 수입신고 및 검사 (수산물 원료 사용시)",
        authorityUrl: "https://www.mof.go.kr/",
        referenceUrl: "https://www.nifs.go.kr/page?id=open_content_02_01_02"
      },
      {
        authority: "환경부",
        category: "포장재규제",
        requirement: "포장재 재질·포장방법에 관한 기준 준수",
        authorityUrl: "https://www.me.go.kr/",
        referenceUrl: "https://www.law.go.kr/법령/자원의절약과재활용촉진에관한법률"
      }
    ]
  },
  {
    country: "미국",
    countryCode: "US",
    coordinates: [-95.7129, 37.0902],
    requirements: [
      {
        authority: "FDA",
        category: "시설등록",
        requirement: "식품시설 등록 및 사전통지 의무",
        authorityUrl: "https://www.fda.gov/",
        referenceUrl: "https://www.fda.gov/food/importing-food-products-united-states/importing-food-products-united-states"
      },
      {
        authority: "USDA",
        category: "검역증명",
        requirement: "농산물 검역 및 원산지 증명",
        authorityUrl: "https://www.usda.gov/",
        referenceUrl: "https://www.aphis.usda.gov/aphis/ourfocus/planthealth/import-information/permits/plants-and-plant-products-permits"
      },
      {
        authority: "CBP",
        category: "통관절차",
        requirement: "세관국경보호청 통관 신고",
        authorityUrl: "https://www.cbp.gov/",
        referenceUrl: "https://www.cbp.gov/trade/basic-import-export-procedures"
      }
    ]
  },
  {
    country: "독일",
    countryCode: "DE",
    coordinates: [10.4515, 51.1657],
    requirements: [
      {
        authority: "연방소비자보호청(BVL)",
        category: "EU규정",
        requirement: "EU 식품안전 규정 준수 및 HACCP 인증",
        authorityUrl: "https://www.bvl.bund.de/",
        referenceUrl: "https://ec.europa.eu/food/safety/international_affairs/trade/non-eu-countries_en"
      },
      {
        authority: "연방위험평가연구소(BfR)",
        category: "위해평가",
        requirement: "식품 위해성 평가 및 승인",
        authorityUrl: "https://www.bfr.bund.de/",
        referenceUrl: "https://www.bfr.bund.de/en/food_safety-130.html"
      }
    ]
  },
  {
    country: "영국",
    countryCode: "GB",
    coordinates: [-3.4360, 55.3781],
    requirements: [
      {
        authority: "식품기준청(FSA)",
        category: "수입허가",
        requirement: "식품 수입업체 등록 및 허가",
        authorityUrl: "https://www.food.gov.uk/",
        referenceUrl: "https://www.food.gov.uk/business-guidance/importing-food-from-outside-the-uk"
      },
      {
        authority: "영국 세관청(HMRC)",
        category: "통관절차",
        requirement: "관세 및 부가세 신고",
        authorityUrl: "https://www.gov.uk/government/organisations/hm-revenue-customs",
        referenceUrl: "https://www.gov.uk/guidance/importing-food-drink-or-agricultural-products-to-the-uk"
      }
    ]
  },
  {
    country: "호주",
    countryCode: "AU",
    coordinates: [133.7751, -25.2744],
    requirements: [
      {
        authority: "농업부(DAFF)",
        category: "검역허가",
        requirement: "생물보안법에 따른 수입허가 및 검역",
        authorityUrl: "https://www.agriculture.gov.au/",
        referenceUrl: "https://www.agriculture.gov.au/import/goods/food"
      },
      {
        authority: "식품기준청(FSANZ)",
        category: "식품기준",
        requirement: "호주-뉴질랜드 식품기준 준수",
        authorityUrl: "https://www.foodstandards.gov.au/",
        referenceUrl: "https://www.foodstandards.gov.au/industry/importing/Pages/default.aspx"
      }
    ]
  },
  {
    country: "캐나다",
    countryCode: "CA",
    coordinates: [-106.3468, 56.1304],
    requirements: [
      {
        authority: "캐나다 식품검사청(CFIA)",
        category: "수입허가",
        requirement: "식품 수입허가 및 안전성 검사",
        authorityUrl: "https://www.inspection.gc.ca/",
        referenceUrl: "https://www.inspection.gc.ca/food/importing-food-and-agricultural-products/eng/1299846834389/1299846885105"
      },
      {
        authority: "캐나다 국경청(CBSA)",
        category: "통관절차",
        requirement: "관세 및 세금 신고",
        authorityUrl: "https://www.cbsa-asfc.gc.ca/",
        referenceUrl: "https://www.cbsa-asfc.gc.ca/import/food-aliments/menu-eng.html"
      }
    ]
  },
  {
    country: "싱가포르",
    countryCode: "SG",
    coordinates: [103.8198, 1.3521],
    requirements: [
      {
        authority: "싱가포르 식품청(SFA)",
        category: "수입허가",
        requirement: "식품 수입업체 면허 및 제품 승인",
        authorityUrl: "https://www.sfa.gov.sg/",
        referenceUrl: "https://www.sfa.gov.sg/food-import-export/importing-food-products/overview"
      },
      {
        authority: "기업청(ACRA)",
        category: "사업등록",
        requirement: "수입업체 사업자 등록",
        authorityUrl: "https://www.acra.gov.sg/",
        referenceUrl: "https://www.acra.gov.sg/how-to-guides/setting-up-a-local-company"
      }
    ]
  }
];

const ExportRequirements = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const selectedCountryData = useMemo(() => {
    return exportRequirementsData.find(item => item.countryCode === selectedCountry);
  }, [selectedCountry]);

  const handleCountryClick = (countryCode: string) => {
    const countryData = exportRequirementsData.find(item => item.countryCode === countryCode);
    if (countryData) {
      setSelectedCountry(countryCode);
    }
  };

  const downloadCSV = () => {
    const csvContent = [
      ["국가", "담당기관", "카테고리", "요구사항", "기관URL", "참조URL"].join(","),
      ...exportRequirementsData.flatMap(country =>
        country.requirements.map(req =>
          [
            country.country,
            req.authority,
            req.category,
            `"${req.requirement}"`,
            req.authorityUrl,
            req.referenceUrl
          ].join(",")
        )
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "export_requirements.csv";
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">수출 요구사항 분석</h2>
          <p className="text-gray-600">
            9개국 대상 수출 요구사항 및 규제 정보
          </p>
        </div>
        <Button onClick={downloadCSV} className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          CSV 다운로드
        </Button>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">9</div>
            <p className="text-sm text-gray-600">대상 국가</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">
              {exportRequirementsData.reduce((sum, country) => sum + country.requirements.length, 0)}
            </div>
            <p className="text-sm text-gray-600">총 요구사항</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {exportRequirementsData.reduce((sum, country) => sum + country.requirements.filter(req => req.category === "시설등록" || req.category === "수입허가").length, 0)}
            </div>
            <p className="text-sm text-gray-600">핵심 허가사항</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 세계 지도 */}
        <Card>
          <CardHeader>
            <CardTitle>수출 대상국 지도</CardTitle>
            <CardDescription>
              국가를 클릭하면 상세 요구사항을 확인할 수 있습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-96 bg-blue-50 rounded-lg overflow-hidden">
              <ComposableMap
                projection="geoMercator"
                projectionConfig={{
                  scale: 120,
                  center: [0, 20]
                }}
                width={800}
                height={400}
              >
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const countryData = exportRequirementsData.find(
                        country => country.countryCode === geo.properties.ISO_A2
                      );
                      
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          onMouseEnter={() => {
                            if (countryData) {
                              setHoveredCountry(countryData.country);
                            }
                          }}
                          onMouseLeave={() => {
                            setHoveredCountry(null);
                          }}
                          onClick={() => {
                            if (countryData) {
                              handleCountryClick(countryData.countryCode);
                            }
                          }}
                          style={{
                            default: {
                              fill: countryData ? "#3b82f6" : "#e5e7eb",
                              outline: "none",
                              stroke: "#ffffff",
                              strokeWidth: 0.5,
                            },
                            hover: {
                              fill: countryData ? "#1d4ed8" : "#e5e7eb",
                              outline: "none",
                              stroke: "#ffffff",
                              strokeWidth: 0.5,
                              cursor: countryData ? "pointer" : "default",
                            },
                            pressed: {
                              fill: countryData ? "#1e40af" : "#e5e7eb",
                              outline: "none",
                              stroke: "#ffffff",
                              strokeWidth: 0.5,
                            },
                          }}
                        />
                      );
                    })
                  }
                </Geographies>
                
                {/* 마커 표시 */}
                {exportRequirementsData.map((country) => (
                  <Marker key={country.countryCode} coordinates={country.coordinates}>
                    <circle
                      r={8}
                      fill="#ef4444"
                      stroke="#ffffff"
                      strokeWidth={3}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleCountryClick(country.countryCode)}
                    />
                  </Marker>
                ))}
              </ComposableMap>
              
              {/* 호버 툴팁 */}
              {hoveredCountry && (
                <div className="absolute top-4 left-4 bg-black text-white px-2 py-1 rounded text-sm">
                  {hoveredCountry}
                </div>
              )}
            </div>
            
            {/* 범례 */}
            <div className="mt-4 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                <span>수출 대상국</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span>주요 시장</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-300 rounded"></div>
                <span>기타 국가</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 국가별 상세 정보 */}
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedCountryData ? `${selectedCountryData.country} 수출 요구사항` : "국가를 선택하세요"}
            </CardTitle>
            <CardDescription>
              {selectedCountryData 
                ? `${selectedCountryData.requirements.length}개 주요 요구사항`
                : "지도에서 국가를 클릭하면 상세 정보를 확인할 수 있습니다"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedCountryData ? (
              <div className="space-y-4">

                {/* 요구사항 목록 */}
                <div className="space-y-3">
                  {selectedCountryData.requirements.map((req, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-blue-600" />
                          <span className="font-semibold">{req.authority}</span>
                        </div>
                        <Badge variant="outline">{req.category}</Badge>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{req.requirement}</p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(req.authorityUrl, '_blank')}
                          className="flex items-center gap-1"
                        >
                          <Building2 className="w-3 h-3" />
                          담당기관
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(req.referenceUrl, '_blank')}
                          className="flex items-center gap-1"
                        >
                          <FileText className="w-3 h-3" />
                          참조자료
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>지도에서 국가를 선택하면</p>
                <p>상세한 수출 요구사항을 확인할 수 있습니다</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 전체 요구사항 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>전체 수출 요구사항 요약</CardTitle>
          <CardDescription>모든 대상국의 수출 요구사항 한눈에 보기</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>국가</TableHead>
                <TableHead>요구사항 수</TableHead>
                <TableHead>주요 담당기관</TableHead>
                <TableHead>핵심 요구사항</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exportRequirementsData.map((country) => (
                <TableRow 
                  key={country.countryCode}
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => setSelectedCountry(country.countryCode)}
                >
                  <TableCell className="font-medium">{country.country}</TableCell>
                  <TableCell>{country.requirements.length}개</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {country.requirements.slice(0, 2).map((req, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {req.authority}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <div className="space-y-1">
                      {country.requirements.slice(0, 2).map((req, idx) => (
                        <div key={idx} className="text-xs text-gray-600 truncate">
                          {req.requirement}
                        </div>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExportRequirements;