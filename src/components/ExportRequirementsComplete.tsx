import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { Download, ExternalLink, Building2, FileText, AlertCircle } from "lucide-react";

// 실제 업로드된 데이터를 기반으로 한 완전한 수출요구사항 데이터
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
      },
      {
        authority: "해관총서(GACC)",
        category: "건강증명서",
        requirement: "육류 유제품 포함 제품 시 정부기관 발행 위생증명서 필요",
        authorityUrl: "http://www.gacc.gov.cn/",
        referenceUrl: "https://www.fas.usda.gov/data/china-administrative-measures-import-and-export-food-safety"
      },
      {
        authority: "해관총서(GACC)",
        category: "제품등록",
        requirement: "내외포장재에 등록번호 표시 의무",
        authorityUrl: "http://www.gacc.gov.cn/",
        referenceUrl: "https://www.fas.usda.gov/data/china-administrative-measures-import-and-export-food-safety"
      }
    ]
  },
  {
    country: "일본",
    countryCode: "JP",
    coordinates: [138.2529, 36.2048],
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
      },
      {
        authority: "동식물검역소",
        category: "위생증명서",
        requirement: "육류 유제품 포함 제품 시 정부기관 발행 위생증명서",
        authorityUrl: "-",
        referenceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/yunyu_kanshi/kanshi/index_00004.html"
      },
      {
        authority: "후생노동성(MHLW)",
        category: "영업허가",
        requirement: "수입업체 식품위생법상 영업허가 필요",
        authorityUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html",
        referenceUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html"
      },
      {
        authority: "동식물검역소",
        category: "검역검사",
        requirement: "도착항 검역소에서 서류심사 및 현물검사 실시",
        authorityUrl: "-",
        referenceUrl: "https://www.mhlw.go.jp/english/topics/importedfoods/1.html"
      }
    ]
  },
  {
    country: "유럽연합",
    countryCode: "EU",
    coordinates: [10.4515, 51.1657],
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
        authorityUrl: "-",
        referenceUrl: "https://www.cbi.eu/market-information/processed-fruit-vegetables-edible-nuts/buyer-requirements"
      },
      {
        authority: "공인인증기관",
        category: "유기인증",
        requirement: "유기농 제품 시 공인 인증기관 심사 및 승인 필수",
        authorityUrl: "-",
        referenceUrl: "https://www.ams.usda.gov/services/organic-certification/international-trade/european-union"
      },
      {
        authority: "각국 관할당국",
        category: "라벨링",
        requirement: "EU 공식 언어로 소비자가 이해할 수 있는 표시 의무",
        authorityUrl: "https://food.ec.europa.eu/safety/labelling-and-nutrition_en",
        referenceUrl: "https://www.cbi.eu/market-information/processed-fruit-vegetables-edible-nuts/buyer-requirements"
      },
      {
        authority: "각국 관할당국",
        category: "알레르기표시",
        requirement: "14개 주요 알레르기 유발요소 명확 표시 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.cbi.eu/market-information/processed-fruit-vegetables-edible-nuts/buyer-requirements"
      },
      {
        authority: "각국 수의당국",
        category: "건강증명서",
        requirement: "동물성 원료 사용 제품 시 수출국 정부기관 발행 증명서",
        authorityUrl: "-",
        referenceUrl: "https://www.cbi.eu/market-information/processed-fruit-vegetables-edible-nuts/buyer-requirements"
      }
    ]
  },
  {
    country: "싱가포르",
    countryCode: "SG",
    coordinates: [103.8198, 1.3521],
    requirements: [
      {
        authority: "식품청(SFA)",
        category: "업체등록",
        requirement: "SFA에 업체 등록 및 등록번호 취득 필수",
        authorityUrl: "https://www.sfa.gov.sg/food-import-export/commercial-food-imports",
        referenceUrl: "https://www.customs.gov.sg/businesses/national-single-window/tradenet/competent-authorities-requirements/sfa-processed-food/"
      },
      {
        authority: "식품청(SFA)",
        category: "수입허가",
        requirement: "수입업체 SFA 라이선스/등록 필요",
        authorityUrl: "https://www.sfa.gov.sg/food-import-export/commercial-food-imports",
        referenceUrl: "https://www.sfa.gov.sg/food-import-export/commercial-imports/import-requirements-for-food-food-products"
      },
      {
        authority: "식품청(SFA)",
        category: "식품안전",
        requirement: "육류 육가공품은 SFA 승인 공급처에서만 수입 가능",
        authorityUrl: "https://www.sfa.gov.sg/food-import-export/commercial-food-imports",
        referenceUrl: "https://www.sfa.gov.sg/food-import-export/commercial-imports/import-requirements-for-food-food-products"
      },
      {
        authority: "식품청(SFA)",
        category: "인증",
        requirement: "HACCP 또는 ISO 22000 인증 권장",
        authorityUrl: "https://www.sfa.gov.sg/food-import-export/commercial-food-imports",
        referenceUrl: "https://www.sfa.gov.sg/food-import-export/commercial-imports/import-requirements-for-food-food-products"
      },
      {
        authority: "식품청(SFA)",
        category: "할랄인증",
        requirement: "무슬림 시장 대상 시 할랄 인증 필요",
        authorityUrl: "https://www.sfa.gov.sg/food-import-export/commercial-food-imports",
        referenceUrl: "https://www.sfa.gov.sg/food-import-export/commercial-imports/import-requirements-for-food-food-products"
      }
    ]
  },
  {
    country: "호주",
    countryCode: "AU",
    coordinates: [133.7751, -25.2744],
    requirements: [
      {
        authority: "농업수자원환경부(DAWE)",
        category: "수입조건",
        requirement: "생물보안법(2015) 및 수입식품관리법(1992) 준수",
        authorityUrl: "https://bicon.agriculture.gov.au/BiconWeb4.0",
        referenceUrl: "https://www.agriculture.gov.au/agriculture-land/farm-food-drought/food/regulation-safety"
      },
      {
        authority: "식품표준청(FSANZ)",
        category: "표준준수",
        requirement: "호주 뉴질랜드 식품표준규정 준수 필수",
        authorityUrl: "-",
        referenceUrl: "https://www.foodstandards.gov.au/consumer/imported-foods"
      },
      {
        authority: "농업수자원환경부(DAFF)",
        category: "검역검사",
        requirement: "위험도 기반 국경검사 프로그램 적용",
        authorityUrl: "-",
        referenceUrl: "https://www.foodstandards.gov.au/consumer/imported-foods"
      },
      {
        authority: "호주-뉴질랜드 식품기준청(FSANZ)",
        category: "라벨링",
        requirement: "영양성분표시 및 알레르기 유발요소 표시 의무",
        authorityUrl: "https://www.foodstandards.gov.au/code/Pages/default.aspx",
        referenceUrl: "https://www.foodstandards.gov.au/business/labelling"
      },
      {
        authority: "농업수자원환경부(DAFF)",
        category: "수입조건확인",
        requirement: "BICON 시스템을 통한 식품별 수입조건 확인",
        authorityUrl: "-",
        referenceUrl: "https://www.agriculture.gov.au/biosecurity-trade/import/goods/food/type"
      }
    ]
  },
  {
    country: "캐나다",
    countryCode: "CA",
    coordinates: [-106.3468, 56.1304],
    requirements: [
      {
        authority: "식품검사청(CFIA)",
        category: "라이선스",
        requirement: "안전한 캐나다 식품 규정(SFCR)에 따른 라이선스 필요",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://inspection.canada.ca/en/importing-food-plants-animals/food-imports/food-specific-requirements"
      },
      {
        authority: "식품검사청(CFIA)",
        category: "라벨링",
        requirement: "영어 프랑스어 이중 언어 라벨링 의무",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://www.canada.ca/en/health-canada/services/food-nutrition/legislation-guidelines/guidance-documents/front-package-nutrition-symbol-labelling-industry.html"
      },
      {
        authority: "식품검사청(CFIA)",
        category: "건강증명서",
        requirement: "육류 포함 제품 시 공식 육류검사증명서(OMIC) 필요",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://inspection.canada.ca/en/importing-food-plants-animals/food-imports/food-specific-requirements/procedures-omics"
      },
      {
        authority: "식품검사청(CFIA)",
        category: "영양표시",
        requirement: "영양성분표 및 전면 영양표시 의무",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://www.canada.ca/en/health-canada/services/food-nutrition/legislation-guidelines/guidance-documents/front-package-nutrition-symbol-labelling-industry.html"
      },
      {
        authority: "식품검사청(CFIA)",
        category: "추적가능성",
        requirement: "추적가능성 및 예방통제 시스템 구축 의무",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://inspection.canada.ca/en/food-labels/labelling"
      },
      {
        authority: "식품검사청(CFIA)",
        category: "유기인증",
        requirement: "유기농 제품 시 95% 이상 유기성분 및 캐나다 유기농 로고 사용 가능",
        authorityUrl: "https://inspection.canada.ca/food-licences",
        referenceUrl: "https://inspection.canada.ca/en/importing-food-plants-animals/food-imports/food-specific-requirements/meat-products"
      }
    ]
  },
  {
    country: "홍콩",
    countryCode: "HK",
    coordinates: [114.1694, 22.3193],
    requirements: [
      {
        authority: "식품환경위생서(FEHD)",
        category: "수입허가",
        requirement: "식품수입업체 등록 및 수입허가 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fehd.gov.hk/english/pleasant_environment/food/index.html"
      },
      {
        authority: "식품환경위생서(FEHD)",
        category: "라벨링",
        requirement: "중국어 또는 영어 라벨링 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.fehd.gov.hk/english/pleasant_environment/food/index.html"
      },
      {
        authority: "식품환경위생서(FEHD)",
        category: "건강증명서",
        requirement: "육류 유제품 포함 제품 시 원산지 건강증명서 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fehd.gov.hk/english/pleasant_environment/food/index.html"
      }
    ]
  },
  {
    country: "베트남",
    countryCode: "VN",
    coordinates: [108.2772, 14.0583],
    requirements: [
      {
        authority: "보건부",
        category: "식품안전",
        requirement: "식품안전법에 따른 식품안전 조건 충족 필요",
        authorityUrl: "-",
        referenceUrl: "https://moh.gov.vn/"
      },
      {
        authority: "농업농촌개발부",
        category: "수입허가",
        requirement: "식품 수입허가증 취득 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.mard.gov.vn/"
      },
      {
        authority: "보건부",
        category: "라벨링",
        requirement: "베트남어 라벨링 의무 (영양성분표 포함)",
        authorityUrl: "-",
        referenceUrl: "https://moh.gov.vn/"
      },
      {
        authority: "농업농촌개발부",
        category: "검역",
        requirement: "식물검역증명서 (식물성 원료) 또는 수의증명서 (동물성 원료) 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.mard.gov.vn/"
      }
    ]
  },
  {
    country: "태국",
    countryCode: "TH",
    coordinates: [100.9925, 15.8700],
    requirements: [
      {
        authority: "식품의약품청(FDA)",
        category: "수입허가",
        requirement: "식품수입업체 등록 및 수입허가 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.moph.go.th/sites/default/files/2018-12/Regulation_food_import.pdf"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "GMP인증",
        requirement: "우수제조기준(GMP) 인증 또는 HACCP 인증 권장",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.moph.go.th/sites/default/files/2018-12/Regulation_food_import.pdf"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "라벨링",
        requirement: "태국어 라벨링 의무 (영양성분표 포함)",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.moph.go.th/sites/default/files/2018-12/Regulation_food_import.pdf"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "건강증명서",
        requirement: "동물성 원료 포함 제품 시 원산지 건강증명서 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.moph.go.th/sites/default/files/2018-12/Regulation_food_import.pdf"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "할랄인증",
        requirement: "무슬림 시장 대상 시 할랄 인증 권장",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.moph.go.th/sites/default/files/2018-12/Regulation_food_import.pdf"
      }
    ]
  },
  {
    country: "말레이시아",
    countryCode: "MY",
    coordinates: [101.9758, 4.2105],
    requirements: [
      {
        authority: "보건부",
        category: "수입허가",
        requirement: "식품수입업체 등록 및 수입허가 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.moh.gov.my/moh/modules_resources/english/database_stores/96/337_352.pdf"
      },
      {
        authority: "보건부",
        category: "할랄인증",
        requirement: "할랄 인증 (JAKIM) 필수",
        authorityUrl: "-",
        referenceUrl: "https://www.halal.gov.my/v4/"
      },
      {
        authority: "보건부",
        category: "라벨링",
        requirement: "말레이어 또는 영어 라벨링 (할랄 마크 포함)",
        authorityUrl: "-",
        referenceUrl: "https://www.moh.gov.my/moh/modules_resources/english/database_stores/96/337_352.pdf"
      },
      {
        authority: "보건부",
        category: "건강증명서",
        requirement: "동물성 원료 포함 제품 시 원산지 건강증명서 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.moh.gov.my/moh/modules_resources/english/database_stores/96/337_352.pdf"
      }
    ]
  },
  {
    country: "인도네시아",
    countryCode: "ID",
    coordinates: [113.9213, -0.7893],
    requirements: [
      {
        authority: "식품의약품감독청(BPOM)",
        category: "등록",
        requirement: "식품등록증명서(ML) 또는 유통허가증명서(MD) 취득",
        authorityUrl: "https://www.pom.go.id/",
        referenceUrl: "https://www.pom.go.id/new/index.php/view/regulasi/508"
      },
      {
        authority: "종교부(MUI)",
        category: "할랄인증",
        requirement: "할랄 인증 필수 (MUI 또는 공인기관)",
        authorityUrl: "-",
        referenceUrl: "https://www.halalmui.org/"
      },
      {
        authority: "식품의약품감독청(BPOM)",
        category: "라벨링",
        requirement: "인도네시아어 라벨링 의무 (할랄 마크 포함)",
        authorityUrl: "https://www.pom.go.id/",
        referenceUrl: "https://www.pom.go.id/new/index.php/view/regulasi/508"
      },
      {
        authority: "농업부",
        category: "건강증명서",
        requirement: "동물성 원료 포함 제품 시 원산지 건강증명서 및 수의증명서",
        authorityUrl: "-",
        referenceUrl: "https://www.pertanian.go.id/"
      }
    ]
  },
  {
    country: "필리핀",
    countryCode: "PH",
    coordinates: [121.7740, 12.8797],
    requirements: [
      {
        authority: "식품의약품청(FDA)",
        category: "제품등록",
        requirement: "제품등록증명서(CPR) 또는 라이선스(LTO) 취득 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov.ph/regulation-of-health-products/food/"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "라벨링",
        requirement: "필리핀어 또는 영어 라벨링 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov.ph/regulation-of-health-products/food/"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "건강증명서",
        requirement: "육류 포함 제품 시 원산지 건강증명서 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov.ph/regulation-of-health-products/food/"
      },
      {
        authority: "농업부",
        category: "검역증명서",
        requirement: "식물성 원료에 대한 식물검역증명서 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.da.gov.ph/"
      }
    ]
  },
  {
    country: "인도",
    countryCode: "IN",
    coordinates: [78.9629, 20.5937],
    requirements: [
      {
        authority: "식품안전표준청(FSSAI)",
        category: "라이선스",
        requirement: "식품사업운영자 라이선스(FSSAI) 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fssai.gov.in/"
      },
      {
        authority: "식품안전표준청(FSSAI)",
        category: "등록",
        requirement: "수입식품 등록 및 승인 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fssai.gov.in/"
      },
      {
        authority: "식품안전표준청(FSSAI)",
        category: "라벨링",
        requirement: "힌디어 또는 영어 라벨링 (영양성분표 포함)",
        authorityUrl: "-",
        referenceUrl: "https://www.fssai.gov.in/"
      },
      {
        authority: "동식물검역청",
        category: "건강증명서",
        requirement: "동물성 원료 포함 제품 시 원산지 수의건강증명서",
        authorityUrl: "-",
        referenceUrl: "https://www.plantquarantineindia.nic.in/"
      }
    ]
  },
  {
    country: "미국",
    countryCode: "US",
    coordinates: [-95.7129, 37.0902],
    requirements: [
      {
        authority: "식품의약품청(FDA)",
        category: "시설등록",
        requirement: "FDA 식품시설 등록 필수",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov/food/food-facility-registration-process-prior-notice-imported-food/food-facility-registration"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "사전통지",
        requirement: "수입 전 FDA 사전통지 시스템 신고 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov/food/importing-food-products-united-states/prior-notice-imported-food"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "영양표시",
        requirement: "영양성분표(Nutrition Facts) 표시 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov/food/food-labeling-nutrition/nutrition-facts-label"
      },
      {
        authority: "식품의약품청(FDA)",
        category: "HARPC",
        requirement: "위해분석 및 위험기반 예방관리(HARPC) 적용",
        authorityUrl: "-",
        referenceUrl: "https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-preventive-controls-human-food"
      },
      {
        authority: "농무부(USDA)",
        category: "유기인증",
        requirement: "유기농 제품 시 USDA 유기인증 필요",
        authorityUrl: "https://www.fsis.usda.gov/inspection/import-export",
        referenceUrl: "https://www.ams.usda.gov/services/organic-certification"
      }
    ]
  },
  {
    country: "영국",
    countryCode: "GB",
    coordinates: [-3.4360, 55.3781],
    requirements: [
      {
        authority: "식품표준청(FSA)",
        category: "등록",
        requirement: "식품사업자 등록 및 승인 필요",
        authorityUrl: "-",
        referenceUrl: "https://www.food.gov.uk/business-guidance/register-a-food-business"
      },
      {
        authority: "식품표준청(FSA)",
        category: "HACCP",
        requirement: "HACCP 기반 식품안전관리시스템 구축 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.food.gov.uk/business-guidance/hazard-analysis-and-critical-control-points-haccp"
      },
      {
        authority: "식품표준청(FSA)",
        category: "라벨링",
        requirement: "영어 라벨링 및 알레르기 유발요소 표시 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.food.gov.uk/business-guidance/allergen-guidance-for-food-businesses"
      },
      {
        authority: "환경식품농촌부(DEFRA)",
        category: "수입허가",
        requirement: "EU 탈퇴 후 수입허가 및 국경관리 시스템 적용",
        authorityUrl: "-",
        referenceUrl: "https://www.gov.uk/guidance/import-of-products-animals-food-and-feed-system"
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
        category: "영업신고",
        requirement: "식품제조 가공업 영업신고 또는 영업등록 필수",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.gov.kr/mw/AA020InfoCappView.do?HighCtgCD=A09006&CappBizCD=14600000021&tp_seq=02"
      },
      {
        authority: "식품의약품안전처",
        category: "HACCP인증",
        requirement: "냉동식품 냉장식품 등 고위험 식품 HACCP 인증 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.mfds.go.kr/brd/m_513/list.do"
      },
      {
        authority: "식품의약품안전처",
        category: "위생교육",
        requirement: "식품위생법 제41조에 따른 식품위생교육 이수 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://foodsafetykorea.go.kr/portal/board/boardDetail.do?menu_no=3504&bbs_no=bbs1021&ntctxt_no=1065284&menu_grp=MENU_NEW04"
      },
      {
        authority: "식품의약품안전처",
        category: "라벨링",
        requirement: "식품위생법에 따른 한글 표시 의무 (제품명 원재료명 내용량 유통기한 등)",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "영양성분표시",
        requirement: "식품위생법 시행규칙에 따른 영양성분표 표시 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "보존기준",
        requirement: "냉동식품 -18도 이하 냉장식품 10도 이하 유지 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "알레르기표시",
        requirement: "알레르기 유발가능 원료 22개 항목 표시 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "위생관리책임자",
        requirement: "식품위생법 제41조의2에 따른 위생관리책임자 지정 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://foodsafetykorea.go.kr/portal/board/boardDetail.do?menu_no=3504&bbs_no=bbs1021&ntctxt_no=1065284&menu_grp=MENU_NEW04"
      },
      {
        authority: "식품의약품안전처",
        category: "이물검사",
        requirement: "원재료 및 완제품에 대한 이물질 검사 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "품질검사",
        requirement: "자가품질검사 또는 위탁검사 의무 (미생물 잔류농약 등)",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "제조기록",
        requirement: "제조 가공 유통 전 과정 기록 보관 의무 (2년간)",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "식품의약품안전처",
        category: "시설기준",
        requirement: "식품위생법 시행규칙 별표 14 식품제조 가공업 시설기준 준수",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.law.go.kr/법령/식품위생법"
      },
      {
        authority: "식품의약품안전처",
        category: "원산지표시",
        requirement: "농수산물의 원산지 표시에 관한 법률에 따른 원산지 표시 의무",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/foodcode/01_03.jsp?idx=13"
      },
      {
        authority: "공정거래위원회",
        category: "표시광고법",
        requirement: "표시 광고의 공정화에 관한 법률 준수 (허위 과대광고 금지)",
        authorityUrl: "-",
        referenceUrl: "https://www.ftc.go.kr/"
      },
      {
        authority: "국세청",
        category: "부가가치세",
        requirement: "사업자등록 및 부가가치세 신고 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.nts.go.kr/"
      },
      {
        authority: "고용노동부",
        category: "산업안전보건",
        requirement: "산업안전보건법에 따른 안전보건관리체계 구축",
        authorityUrl: "-",
        referenceUrl: "https://www.moel.go.kr/"
      },
      {
        authority: "환경부",
        category: "폐기물관리",
        requirement: "폐기물관리법에 따른 포장재 재활용 의무",
        authorityUrl: "-",
        referenceUrl: "https://www.me.go.kr/"
      },
      {
        authority: "한국식품안전관리인증원",
        category: "HACCP인증심사",
        requirement: "HACCP 인증을 위한 현장심사 및 연간 사후관리",
        authorityUrl: "-",
        referenceUrl: "https://www.haccp.or.kr/"
      },
      {
        authority: "식품의약품안전처",
        category: "수입신고",
        requirement: "수입식품 등 수입신고 및 검사 (해외 생산 시)",
        authorityUrl: "https://impfood.mfds.go.kr/",
        referenceUrl: "https://www.foodsafetykorea.go.kr/portal/specialinfo/searchInfoProduct.do?menu_no=2815&menu_grp=MENU_NEW02"
      }
    ]
  }
];

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const ExportRequirementsNew = () => {
  const [selectedCountry, setSelectedCountry] = useState("한국");
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const currentCountryData = useMemo(() => {
    return exportRequirementsData.find(country => country.country === selectedCountry);
  }, [selectedCountry]);

  const downloadCSV = () => {
    if (!currentCountryData) return;
    
    const csvContent = [
      ["담당기관", "카테고리", "요구사항", "기관URL", "참조URL"].join(","),
      ...currentCountryData.requirements.map(req => [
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
    link.download = `${selectedCountry}_export_requirements.csv`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>수출 요구사항 분석</CardTitle>
          <CardDescription>국가별 밀키트 수출 시 필요한 법적 요구사항 및 인증 절차</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6">
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="국가 선택" />
              </SelectTrigger>
              <SelectContent>
                {exportRequirementsData.map(country => (
                  <SelectItem key={country.countryCode} value={country.country}>
                    {country.country}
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">담당기관 수</p>
                <p className="text-2xl font-bold text-gray-900">
                  {currentCountryData ? new Set(currentCountryData.requirements.map(r => r.authority)).size : 0}개
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">총 요구사항</p>
                <p className="text-2xl font-bold text-gray-900">
                  {currentCountryData?.requirements.length || 0}건
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">핵심 허가사항</p>
                <p className="text-2xl font-bold text-gray-900">
                  {currentCountryData ? currentCountryData.requirements.filter(r => 
                    r.category.includes('허가') || r.category.includes('등록') || r.category.includes('인증')
                  ).length : 0}건
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 지도 */}
      <Card>
        <CardHeader>
          <CardTitle>글로벌 수출 요구사항 지도</CardTitle>
          <CardDescription>각 국가별 수출 요구사항 현황</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full h-72">
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{
                scale: 90,
                center: [0, 5]
              }}
              width={800}
              height={288}
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      style={{
                        default: {
                          fill: "#e5e7eb",
                          outline: "none",
                          stroke: "#ffffff",
                          strokeWidth: 0.5,
                        },
                        hover: {
                          fill: "#d1d5db",
                          outline: "none",
                          stroke: "#ffffff",
                          strokeWidth: 0.5,
                        },
                        pressed: {
                          fill: "#d1d5db",
                          outline: "none",
                          stroke: "#ffffff",
                          strokeWidth: 0.5,
                        },
                      }}
                    />
                  ))
                }
              </Geographies>
              
              {exportRequirementsData.map((country) => (
                <Marker key={country.countryCode} coordinates={country.coordinates}>
                  <circle
                    r={8}
                    fill={country.country === selectedCountry ? "#ef4444" : "#3b82f6"}
                    stroke="#ffffff"
                    strokeWidth={2}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelectedCountry(country.country)}
                    onMouseEnter={() => setHoveredCountry(country.country)}
                    onMouseLeave={() => setHoveredCountry(null)}
                  />
                  {(hoveredCountry === country.country || selectedCountry === country.country) && (
                    <>
                      <text
                        textAnchor="middle"
                        y={-15}
                        style={{ 
                          fontFamily: "system-ui", 
                          fontSize: "12px", 
                          fontWeight: "bold", 
                          fill: "#374151",
                          cursor: "pointer"
                        }}
                        onClick={() => setSelectedCountry(country.country)}
                      >
                        {country.country}
                      </text>
                      <text
                        textAnchor="middle"
                        y={25}
                        style={{ 
                          fontFamily: "system-ui", 
                          fontSize: "10px", 
                          fill: "#6b7280"
                        }}
                      >
                        {country.requirements.length}건
                      </text>
                    </>
                  )}
                </Marker>
              ))}
            </ComposableMap>
          </div>
        </CardContent>
      </Card>

      {/* 상세 요구사항 */}
      {currentCountryData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {currentCountryData.country} 수출 요구사항 상세
              <Badge variant="outline">{currentCountryData.requirements.length}건</Badge>
            </CardTitle>
            <CardDescription>
              {currentCountryData.country} 수출 시 준수해야 할 모든 법적 요구사항과 절차
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>담당기관</TableHead>
                  <TableHead>카테고리</TableHead>
                  <TableHead>요구사항</TableHead>
                  <TableHead>링크</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentCountryData.requirements.map((req, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{req.authority}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{req.category}</Badge>
                    </TableCell>
                    <TableCell className="max-w-md">{req.requirement}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {req.authorityUrl !== "-" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(req.authorityUrl, '_blank')}
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            기관
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(req.referenceUrl, '_blank')}
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          참조
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ExportRequirementsNew;