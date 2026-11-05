import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// 상단 고정 헤더: 로고 + 슬롯 포인트(변동 시 플래시). 포인트를 누르면 슬롯으로 간다.
export default function Header({ balance }) {
  const [flash, setFlash] = useState(false)
  const prev = useRef(balance)

  useEffect(() => {
    if (prev.current !== balance) {
      setFlash(true)
      prev.current = balance
      const t = setTimeout(() => setFlash(false), 500)
      return () => clearTimeout(t)
    }
  }, [balance])

  return (
    <header className="topbar">
      <div className="topbar-in">
        <Link to="/" className="brand">
          로또 랩<span className="dot">.</span>
        </Link>
        <Link to="/slot" className="tb-pt" aria-label={`슬롯 게임 보유 포인트 ${balance.toLocaleString()}pt`}>
          <span className={flash ? 'pt-flash' : undefined}>{balance.toLocaleString()}</span>
          <small>pt</small>
        </Link>
      </div>
    </header>
  )
}
