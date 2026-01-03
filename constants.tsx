
import { SiteData } from './types';

export const INITIAL_DATA: SiteData = {
  config: {
    heroTitle: "FANTASTIC CLARK",
    heroSubtitle: "세계 최고의 카지노 프리미엄 에이전시, 당신의 승리를 디자인합니다.",
    heroImage: "https://images.unsplash.com/photo-1596838132731-dd96a352d3ee?auto=format&fit=crop&q=80&w=2000",
    aboutText: "판타스틱 클락은 수년간의 노하우를 바탕으로 최상의 카지노 경험을 제공하는 프리미엄 에이전시입니다. 우리는 고객의 프라이버시를 최우선으로 생각하며, 투명하고 신뢰할 수 있는 서비스를 원칙으로 운영됩니다. 필리핀, 마카오 등 주요 거점에서 전문 에이전트들이 24시간 상주하며 귀하의 완벽한 일정을 서포트합니다.",
    primaryColor: "#8A2BE2",
    agentName: "KEVIN",
    kakaoId: "mrsun50",
    telegramId: "mrsun50"
  },
  services: [
    {
      id: "1",
      title: "프리미엄 VIP 케어",
      description: "입국부터 출국까지 전문 에이전트가 1:1로 밀착 케어하여 완벽한 보안과 편안함을 보장합니다.",
      icon: "ShieldCheckIcon"
    },
    {
      id: "2",
      title: "항공 및 최고급 숙박 예약",
      description: "비즈니스 클래스 항공권 및 5성급 호텔 스위트룸 예약을 지원합니다.",
      icon: "HomeIcon"
    },
    {
      id: "3",
      title: "환전 및 금융 지원",
      description: "안전하고 신속한 고액 환전 및 현지 금융 서비스를 가장 유리한 조건으로 제공합니다.",
      icon: "CurrencyDollarIcon"
    }
  ],
  posts: [
    {
      id: "p1",
      title: "2024년 상반기 VIP 멤버십 혜택 안내",
      content: "새로운 멤버십 등급 추가 및 포인트 적립 정책이 업데이트 되었습니다.",
      date: "2024-05-20"
    },
    {
      id: "p2",
      title: "클락 현지 카지노 최신 동향 리포트",
      content: "필리핀 클락 내 주요 호텔의 테이블 최소 배팅액 및 신규 개장 소식입니다.",
      date: "2024-05-18"
    }
  ]
};
