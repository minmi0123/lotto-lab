import { useCallback, useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from './Header.jsx'
import Icon from './Icon.jsx'
import MenuDrawer from './MenuDrawer.jsx'
import { usePointsCtx } from '../state/PointsContext.jsx'

export default function Layout() {
  const { balance } = usePointsCtx()
  const location = useLocation()
  const navigate = useNavigate()

  // 메뉴 열림 = 히스토리 한 칸(state.menu). 뒤로가기·닫기 모두 navigate(-1) 로 같은 길을 탄다
  const menuOpen = !!location.state?.menu
  const openMenu = () => navigate(location.pathname, { state: { menu: true } })
  const closeMenu = useCallback(() => navigate(-1), [navigate])

  // 새로고침하면 브라우저가 state 를 기억해 메뉴가 열린 채 뜬다 → 처음 한 번만 정리
  useEffect(() => {
    if (location.state?.menu) navigate(location.pathname, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 섹션으로 스크롤은 메뉴가 닫힌 '뒤'에 한다. 뒤로가기(popstate) 때 브라우저가
  // 스크롤 위치를 되돌리므로, 그보다 먼저 스크롤하면 덮어써진다.
  const pendingSec = useRef(null)
  useEffect(() => {
    if (location.state?.menu) return
    const sec = location.state?.sec || pendingSec.current
    if (!sec) return
    pendingSec.current = null
    document.getElementById(sec)?.scrollIntoView({ block: 'start' })
    if (location.state?.sec) navigate(location.pathname, { replace: true })
  }, [location, navigate])

  const pickSection = (id) => {
    if (location.pathname === '/') {
      pendingSec.current = id
      closeMenu()
    } else {
      // 메뉴 칸을 통계로 바꿔 끼운다 → 뒤로가기 하면 원래 페이지
      navigate('/', { replace: true, state: { sec: id } })
    }
  }

  return (
    <>
      <Header balance={balance} />

      <main className="wrap">
        <Outlet />
      </main>

      <nav className="tabbar" aria-label="주 메뉴">
        <div className="tabbar-in">
          <NavLink to="/" end><Icon name="chart" size={22} /><span>통계</span></NavLink>
          <NavLink to="/slot"><Icon name="slot" size={22} /><span>슬롯</span></NavLink>
          <NavLink to="/analyze"><Icon name="target" size={22} /><span>분석</span></NavLink>
          <button type="button" className={menuOpen ? 'active' : undefined} onClick={openMenu} aria-expanded={menuOpen}>
            <Icon name="menu" size={22} /><span>더보기</span>
          </button>
        </div>
      </nav>

      <MenuDrawer open={menuOpen} onClose={closeMenu} onPick={pickSection} />
    </>
  )
}
