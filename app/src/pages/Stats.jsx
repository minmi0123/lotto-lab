import RegionStats from '../components/RegionStats.jsx'
import LatestDraw from '../components/LatestDraw.jsx'
import FreqChart from '../components/FreqChart.jsx'
import HotCold from '../components/HotCold.jsx'
import MiscStats from '../components/MiscStats.jsx'
import HallOfFame from '../components/HallOfFame.jsx'

// 섹션 이동은 하단 탭바의 '더보기' 메뉴가 맡는다 (목록은 sections.js)
export default function Stats() {
  return (
    <div className="grid">
      {/* 최신 회차가 첫 화면의 맨 위 */}
      <LatestDraw />
      <RegionStats />
      <FreqChart />
      <HotCold />
      <MiscStats />
      <HallOfFame />
    </div>
  )
}
