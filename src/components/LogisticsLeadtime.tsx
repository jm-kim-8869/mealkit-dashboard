import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Download, Plane, Ship, Clock, DollarSign } from "lucide-react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

// 세계 지도 토폴로지 URL
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// 확장된 물류 데이터
const logisticsData = [
  // 미국 → 캐나다
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "Canada",
    destCode: "CA",
    mode: "Air",
    serviceType: "Standard",
    carrier: "MSC",
    costUnit: "USD_per_kg",
    baseRate: 9.44,
    totalRate: 6215.97,
    leadTimeDays: 41
  },
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "Canada",
    destCode: "CA",
    mode: "Air",
    serviceType: "Express",
    carrier: "Maersk",
    costUnit: "USD_per_kg",
    baseRate: 6.89,
    totalRate: 4505.66,
    leadTimeDays: 17
  },
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "Canada",
    destCode: "CA",
    mode: "Sea",
    serviceType: "20ft",
    carrier: "CMA CGM",
    costUnit: "USD_per_container",
    baseRate: 4621.59,
    totalRate: 5430.79,
    leadTimeDays: 28
  },
  
  // 미국 → 독일
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "Germany",
    destCode: "DE",
    mode: "Sea",
    serviceType: "20ft",
    carrier: "MSC",
    costUnit: "USD_per_container",
    baseRate: 2431.94,
    totalRate: 4468.60,
    leadTimeDays: 32
  },
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "Germany",
    destCode: "DE",
    mode: "Air",
    serviceType: "Express",
    carrier: "Maersk",
    costUnit: "USD_per_kg",
    baseRate: 4.71,
    totalRate: 5548.67,
    leadTimeDays: 22
  },
  
  // 미국 → 영국
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "United Kingdom",
    destCode: "UK",
    mode: "Air",
    serviceType: "Standard",
    carrier: "CMA CGM",
    costUnit: "USD_per_kg",
    baseRate: 6.36,
    totalRate: 3553.79,
    leadTimeDays: 30
  },
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "United Kingdom",
    destCode: "UK",
    mode: "Sea",
    serviceType: "40ft",
    carrier: "Maersk",
    costUnit: "USD_per_container",
    baseRate: 3245.67,
    totalRate: 4892.34,
    leadTimeDays: 25
  },
  
  // 한국 → 일본
  {
    month: "2025-01",
    originCountry: "South Korea",
    originCode: "KR",
    destCountry: "Japan",
    destCode: "JP",
    mode: "Sea",
    serviceType: "20ft",
    carrier: "MSC",
    costUnit: "USD_per_container",
    baseRate: 1850.00,
    totalRate: 2340.50,
    leadTimeDays: 3
  },
  {
    month: "2025-01",
    originCountry: "South Korea",
    originCode: "KR",
    destCountry: "Japan",
    destCode: "JP",
    mode: "Air",
    serviceType: "Express",
    carrier: "Korean Air",
    costUnit: "USD_per_kg",
    baseRate: 4.20,
    totalRate: 2890.45,
    leadTimeDays: 1
  },
  
  // 한국 → 중국
  {
    month: "2025-01",
    originCountry: "South Korea",
    originCode: "KR",
    destCountry: "China",
    destCode: "CN",
    mode: "Sea",
    serviceType: "20ft",
    carrier: "CMA CGM",
    costUnit: "USD_per_container",
    baseRate: 1650.00,
    totalRate: 2180.75,
    leadTimeDays: 4
  },
  {
    month: "2025-01",
    originCountry: "South Korea",
    originCode: "KR",
    destCountry: "China",
    destCode: "CN",
    mode: "Air",
    serviceType: "Standard",
    carrier: "Asiana",
    costUnit: "USD_per_kg",
    baseRate: 3.80,
    totalRate: 2456.30,
    leadTimeDays: 2
  },
  
  // 한국 → 미국
  {
    month: "2025-01",
    originCountry: "South Korea",
    originCode: "KR",
    destCountry: "United States",
    destCode: "US",
    mode: "Sea",
    serviceType: "40ft",
    carrier: "Maersk",
    costUnit: "USD_per_container",
    baseRate: 3890.00,
    totalRate: 5234.67,
    leadTimeDays: 18
  },
  {
    month: "2025-01",
    originCountry: "South Korea",
    originCode: "KR",
    destCountry: "United States",
    destCode: "US",
    mode: "Air",
    serviceType: "Express",
    carrier: "Korean Air",
    costUnit: "USD_per_kg",
    baseRate: 7.50,
    totalRate: 6789.23,
    leadTimeDays: 2
  },

  // === 양방향 데이터 추가 ===
  
  // 일본 → 한국
  {
    month: "2025-01",
    originCountry: "Japan",
    originCode: "JP",
    destCountry: "South Korea",
    destCode: "KR",
    mode: "Air",
    serviceType: "Express",
    carrier: "JAL Cargo",
    costUnit: "USD_per_kg",
    baseRate: 4.20,
    totalRate: 2890.45,
    leadTimeDays: 2
  },
  {
    month: "2025-01",
    originCountry: "Japan",
    originCode: "JP",
    destCountry: "South Korea",
    destCode: "KR",
    mode: "Sea",
    serviceType: "20ft",
    carrier: "ONE",
    costUnit: "USD_per_container",
    baseRate: 1580.00,
    totalRate: 2145.30,
    leadTimeDays: 3
  },

  // 중국 → 한국
  {
    month: "2025-01",
    originCountry: "China",
    originCode: "CN",
    destCountry: "South Korea",
    destCode: "KR",
    mode: "Sea",
    serviceType: "20ft",
    carrier: "COSCO",
    costUnit: "USD_per_container",
    baseRate: 1520.00,
    totalRate: 2089.60,
    leadTimeDays: 3
  },
  {
    month: "2025-01",
    originCountry: "China",
    originCode: "CN",
    destCountry: "South Korea",
    destCode: "KR",
    mode: "Air",
    serviceType: "Standard",
    carrier: "China Eastern",
    costUnit: "USD_per_kg",
    baseRate: 3.60,
    totalRate: 2234.80,
    leadTimeDays: 2
  },

  // 미국 → 한국
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "South Korea",
    destCode: "KR",
    mode: "Sea",
    serviceType: "40ft",
    carrier: "MSC",
    costUnit: "USD_per_container",
    baseRate: 4120.00,
    totalRate: 5567.40,
    leadTimeDays: 20
  },
  {
    month: "2025-01",
    originCountry: "United States",
    originCode: "US",
    destCountry: "South Korea",
    destCode: "KR",
    mode: "Air",
    serviceType: "Express",
    carrier: "FedEx",
    costUnit: "USD_per_kg",
    baseRate: 8.20,
    totalRate: 7234.56,
    leadTimeDays: 3
  }
];

// 월별 트렌드 데이터 생성 (더 현실적인 데이터)
const generateTrendData = (route: string) => {
  const months = ["2024-09", "2024-10", "2024-11", "2024-12", "2025-01"];
  const baseData = {
    "US-CA": { baseCost: 5000, baseTime: 25 },
    "US-DE": { baseCost: 4800, baseTime: 28 },
    "US-UK": { baseCost: 4200, baseTime: 27 },
    "KR-JP": { baseCost: 2600, baseTime: 2 },
    "KR-CN": { baseCost: 2300, baseTime: 3 },
    "KR-US": { baseCost: 6000, baseTime: 12 }
  };
  
  const base = baseData[route as keyof typeof baseData] || { baseCost: 4000, baseTime: 20 };
  
  return months.map((month, index) => {
    // 계절적 변동 반영 (겨울철 비용 증가)
    const seasonalFactor = month.includes("12") || month.includes("01") ? 1.15 : 1.0;
    const trendFactor = 1 + (index * 0.02); // 점진적 증가
    
    return {
      month,
      cost: Math.round(base.baseCost * seasonalFactor * trendFactor + (Math.random() - 0.5) * 200),
      leadTime: Math.round(base.baseTime * (0.9 + Math.random() * 0.2))
    };
  });
};

// 모든 국가 목록 (출발지와 도착지 공통)
const allCountries = [
  { label: "한국", value: "South Korea", code: "KR" },
  { label: "일본", value: "Japan", code: "JP" },
  { label: "중국", value: "China", code: "CN" },
  { label: "미국", value: "United States", code: "US" },
  { label: "캐나다", value: "Canada", code: "CA" },
  { label: "독일", value: "Germany", code: "DE" },
  { label: "영국", value: "United Kingdom", code: "UK" }
];

const routes = [
  { label: "미국 → 캐나다", value: "US-CA" },
  { label: "미국 → 독일", value: "US-DE" },
  { label: "미국 → 영국", value: "US-UK" },
  { label: "한국 → 일본", value: "KR-JP" },
  { label: "한국 → 중국", value: "KR-CN" },
  { label: "한국 → 미국", value: "KR-US" },
  { label: "일본 → 한국", value: "JP-KR" },
  { label: "중국 → 한국", value: "CN-KR" },
  { label: "미국 → 한국", value: "US-KR" }
];

const LogisticsLeadtime = () => {
  const [selectedOrigin, setSelectedOrigin] = useState("South Korea");
  const [selectedDest, setSelectedDest] = useState("Japan");
  const [selectedMode, setSelectedMode] = useState("전체");
  const [selectedRoute, setSelectedRoute] = useState("KR-JP");
  const filteredData = useMemo(() => {
    return logisticsData.filter(item => {
      const originMatch = item.originCountry === selectedOrigin;
      const destMatch = item.destCountry === selectedDest;
      const modeMatch = selectedMode === "전체" || item.mode === selectedMode;
      return originMatch && destMatch && modeMatch;
    });
  }, [selectedOrigin, selectedDest, selectedMode]);

  const trendData = useMemo(() => {
    return generateTrendData(selectedRoute);
  }, [selectedRoute]);

  const monthlyStats = useMemo(() => {
    const stats = filteredData.reduce((acc, item) => {
      const key = `${item.month}-${item.mode}`;
      if (!acc[key]) {
        acc[key] = {
          month: item.month,
          mode: item.mode,
          avgCost: 0,
          avgLeadTime: 0,
          count: 0
        };
      }
      acc[key].avgCost += item.totalRate;
      acc[key].avgLeadTime += item.leadTimeDays;
      acc[key].count += 1;
      return acc;
    }, {} as any);

    return Object.values(stats).map((stat: any) => ({
      ...stat,
      avgCost: Math.round(stat.avgCost / stat.count),
      avgLeadTime: Math.round(stat.avgLeadTime / stat.count)
    }));
  }, [filteredData]);

  const downloadCSV = () => {
    const csvContent = [
      ["월", "출발국", "도착국", "운송방식", "서비스타입", "운송사", "기본요금", "총요금", "리드타임(일)"].join(","),
      ...filteredData.map(item => [
        item.month,
        item.originCountry,
        item.destCountry,
        item.mode,
        item.serviceType,
        item.carrier,
        item.baseRate,
        item.totalRate,
        item.leadTimeDays
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "logistics_leadtime_analysis.csv";
    link.click();
  };

  // react-simple-maps를 사용한 물류 경로 지도
  const RouteMap = () => {
    const getCountryCoordinates = (country: string) => {
      const coordinates = {
        "United States": [-95.7129, 37.0902],
        "Canada": [-106.3468, 56.1304],
        "Germany": [10.4515, 51.1657],
        "United Kingdom": [-3.4360, 55.3781],
        "South Korea": [127.7669, 35.9078],
        "Japan": [138.2529, 36.2048],
        "China": [104.1954, 35.8617]
      };
      return coordinates[country as keyof typeof coordinates] || [0, 0];
    };

    const originCoords = getCountryCoordinates(selectedOrigin);
    const destCoords = getCountryCoordinates(selectedDest);
    
    return (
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
          
          {/* 출발지 마커 */}
          <Marker coordinates={originCoords}>
            <circle
              r={8}
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text
              textAnchor="middle"
              y={-15}
              style={{ fontFamily: "system-ui", fontSize: "12px", fontWeight: "bold", fill: "#374151" }}
            >
              {selectedOrigin}
            </text>
          </Marker>
          
          {/* 도착지 마커 */}
          <Marker coordinates={destCoords}>
            <circle
              r={8}
              fill="#22c55e"
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text
              textAnchor="middle"
              y={-15}
              style={{ fontFamily: "system-ui", fontSize: "12px", fontWeight: "bold", fill: "#374151" }}
            >
              {selectedDest}
            </text>
          </Marker>
          
          {/* 경로 선 */}
          <line
            x1={originCoords[0] * 800 / 360 + 400}
            y1={200 - originCoords[1] * 400 / 180}
            x2={destCoords[0] * 800 / 360 + 400}
            y2={200 - destCoords[1] * 400 / 180}
            stroke="#3b82f6"
            strokeWidth="3"
            strokeDasharray="8,4"
            markerEnd="url(#arrowhead)"
          />
          
          {/* 화살표 마커 정의 */}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" 
              refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
            </marker>
          </defs>
          
          {/* 운송 수단 아이콘 (중간 지점) */}
          <Marker coordinates={[(originCoords[0] + destCoords[0]) / 2, (originCoords[1] + destCoords[1]) / 2]}>
            <circle r="15" fill="white" stroke="#3b82f6" strokeWidth="2" />
            {selectedMode === "Air" || selectedMode === "전체" ? (
              <g transform="translate(-6, -6)">
                <path d="M12 2L3 7L12 12L21 7L12 2Z" fill="#3b82f6" />
              </g>
            ) : (
              <g transform="translate(-6, -6)">
                <path d="M3 12H21M3 6H21M3 18H21" stroke="#3b82f6" strokeWidth="2" />
              </g>
            )}
          </Marker>
        </ComposableMap>
        
        {/* 범례 */}
        <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-3 rounded-lg shadow-md">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>출발지</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>도착지</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-blue-600" style={{borderTop: "2px dashed #3b82f6"}}></div>
              <span>물류 경로</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>물류 및 리드타임 분석</CardTitle>
          <CardDescription>국가간 물류 비용과 리드타임 추이를 분석합니다</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Select value={selectedOrigin} onValueChange={setSelectedOrigin}>
              <SelectTrigger>
                <SelectValue placeholder="출발국" />
              </SelectTrigger>
              <SelectContent>
                {allCountries.map(country => (
                  <SelectItem key={country.code} value={country.value}>
                    {country.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedDest} onValueChange={setSelectedDest}>
              <SelectTrigger>
                <SelectValue placeholder="도착국" />
              </SelectTrigger>
              <SelectContent>
                {allCountries.map(country => (
                  <SelectItem key={country.code} value={country.value}>
                    {country.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedMode} onValueChange={setSelectedMode}>
              <SelectTrigger>
                <SelectValue placeholder="운송방식" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="전체">전체</SelectItem>
                <SelectItem value="Air">항공</SelectItem>
                <SelectItem value="Sea">해상</SelectItem>
              </SelectContent>
            </Select>
            
            <Button onClick={downloadCSV} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              CSV 다운로드
            </Button>
          </div>
          
          <RouteMap />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 요금 변동 추이 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              요금 변동 추이
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, "비용"]} />
                <Line type="monotone" dataKey="cost" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 리드타임 추이 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              리드타임 추이
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}일`, "리드타임"]} />
                <Line type="monotone" dataKey="leadTime" stroke="#82ca9d" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 월별 평균 통계 */}
      <Card>
        <CardHeader>
          <CardTitle>월별 평균 요금 및 리드타임</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>월</TableHead>
                <TableHead>운송방식</TableHead>
                <TableHead>평균 요금</TableHead>
                <TableHead>평균 리드타임</TableHead>
                <TableHead>데이터 수</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyStats.map((stat, index) => (
                <TableRow key={index}>
                  <TableCell>{stat.month}</TableCell>
                  <TableCell>
                    <Badge variant={stat.mode === "Air" ? "default" : "secondary"}>
                      {stat.mode === "Air" ? "항공" : "해상"}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    ${stat.avgCost.toLocaleString()}
                  </TableCell>
                  <TableCell>{stat.avgLeadTime}일</TableCell>
                  <TableCell>{stat.count}건</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 상세 물류 정보 */}
      <Card>
        <CardHeader>
          <CardTitle>상세 물류 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>운송사</TableHead>
                <TableHead>서비스 타입</TableHead>
                <TableHead>기본 요금</TableHead>
                <TableHead>총 요금</TableHead>
                <TableHead>리드타임</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.carrier}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.serviceType}</Badge>
                  </TableCell>
                  <TableCell>${item.baseRate}</TableCell>
                  <TableCell className="font-bold">
                    ${item.totalRate.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {item.leadTimeDays}일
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

export default LogisticsLeadtime;