import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import { STAT_SECTIONS } from '../sections.js'

// 오른쪽에서 열리는 '더보기' 메뉴. 열림 여부는 Layout 이 히스토리 state 로 관리한다
// (그래서 뒤로가기로도 닫힌다). 닫혀 있을 때도 그려 두고 CSS 로 숨겨 슬라이드 전환을 살린다.
export default function MenuDrawer({ open, onClose, onPick }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    // 메뉴가 떠 있는 동안 뒤 화면이 같이 스크롤되지 않게
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <div className={`drawer-root${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="drawer-dim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="메뉴">
        <div className="drawer-head">
          <span className="brand">메뉴<span className="dot">.</span></span>
          <button ref={closeRef} type="button" className="drawer-x" onClick={onClose} aria-label="메뉴 닫기">
            <Icon name="close" size={24} />
          </button>
        </div>
        <p className="drawer-group"><Icon name="chart" size={14} />통계 대시보드</p>
        <ul className="drawer-list">
          {STAT_SECTIONS.map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => onPick(s.id)}>{s.label}</button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
