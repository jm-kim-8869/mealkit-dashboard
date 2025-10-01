import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewDashboard from "@/components/OverviewDashboard";
import CompetitorPriceAnalysisNew from "@/components/CompetitorPriceAnalysisNew";
import ExportRequirementsComplete from "@/components/ExportRequirementsComplete";
import LogisticsLeadtime from "@/components/LogisticsLeadtime";
import MealkitTrends from "@/components/MealkitTrends";
import ReviewAnalysisComplete from "@/components/ReviewAnalysisComplete";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            밀키트 비즈니스 인사이트 대시보드
          </h1>
          <p className="text-lg text-gray-600">
            총 5,321개 제품 분석 - 경쟁가격, 수출요구사항, 물류, 트렌드, 리뷰 종합 인사이트
          </p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="overview">종합개요</TabsTrigger>
            <TabsTrigger value="competitor-price">경쟁가격 분석</TabsTrigger>
            <TabsTrigger value="export-requirements">수출 요구사항</TabsTrigger>
            <TabsTrigger value="logistics-leadtime">물류 & 리드타임</TabsTrigger>
            <TabsTrigger value="mealkit-trends">밀키트 트렌드</TabsTrigger>
            <TabsTrigger value="review-analysis">리뷰 분석</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <OverviewDashboard />
          </TabsContent>

          <TabsContent value="competitor-price">
            <CompetitorPriceAnalysisNew />
          </TabsContent>

          <TabsContent value="export-requirements">
            <ExportRequirementsComplete />
          </TabsContent>

          <TabsContent value="logistics-leadtime">
            <LogisticsLeadtime />
          </TabsContent>

          <TabsContent value="mealkit-trends">
            <MealkitTrends />
          </TabsContent>

          <TabsContent value="review-analysis">
            <ReviewAnalysisComplete />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;