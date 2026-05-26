import { useState, useEffect } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const translations = {
  zh: {
    title: 'TanChat/TanStar 公会',
    login: '登录',
    account: '账号',
    password: '密码',
    loginError: '账号或密码错误',
    dashboard: '数据看板',
    rankings: '排名',
    accounts: '账号',
    logout: '退出',
    totalIncome: '总收入',
    activeHosts: '活跃主播',
    newHosts: '新主播',
    msgIncome: '消息',
    roomGift: '房间礼物',
    voice: '语音',
    video: '视频',
    other: '其他',
    week: '周',
    allHosts: '所有主播',
    newHostsLabel: '新主播',
    topHosts: 'TOP主播',
    name: '名称',
    userno: 'userno',
    income: '收入',
    level: '等级',
    noData: '暂无数据',
    loading: '加载中...',
    agencyLevel: '公会等级',
    search: '搜索',
    msg: '消息收入',
    room: '房间收入',
    call: '通话收入',
    active: '活跃时长',
    rewards: '奖励',
    bonus: '奖金',
  },
  en: {
    title: 'TanChat/TanStar Agency',
    login: 'Login',
    account: 'Account',
    password: 'Password',
    loginError: 'Invalid credentials',
    dashboard: 'Dashboard',
    rankings: 'Rankings',
    accounts: 'Accounts',
    logout: 'Logout',
    totalIncome: 'Total Income',
    activeHosts: 'Active Hosts',
    newHosts: 'New Hosts',
    msgIncome: 'Msg',
    roomGift: 'Room Gift',
    voice: 'Voice',
    video: 'Video',
    other: 'Other',
    week: 'Week',
    allHosts: 'All Hosts',
    newHostsLabel: 'New Hosts',
    topHosts: 'Top Hosts',
    name: 'Name',
    userno: 'userno',
    income: 'Income',
    level: 'Level',
    noData: 'No data',
    loading: 'Loading...',
    agencyLevel: 'Agency Level',
    search: 'Search',
    msg: 'Msg Income',
    room: 'Room Income',
    call: 'Call Income',
    active: 'Active Time',
    rewards: 'Rewards',
    bonus: 'Bonus',
  },
  tr: {
    title: 'TanChat/TanStar Ajans',
    login: 'Giriş',
    account: 'Hesap',
    password: 'Şifre',
    loginError: 'Geçersiz kimlik',
    dashboard: 'Gösterge',
    rankings: 'Sıralama',
    accounts: 'Hesaplar',
    logout: 'Çıkış',
    totalIncome: 'Toplam Gelir',
    activeHosts: 'Aktif Sunucu',
    newHosts: 'Yeni Sunucu',
    msgIncome: 'Mesaj',
    roomGift: 'Oda Hediyesi',
    voice: 'Ses',
    video: 'Video',
    other: 'Diğer',
    week: 'Hafta',
    allHosts: 'Tüm Sunucular',
    newHostsLabel: 'Yeni Sunucular',
    topHosts: 'En İyi Sunucular',
    name: 'İsim',
    userno: 'userno',
    income: 'Gelir',
    level: 'Seviye',
    noData: 'Veri yok',
    loading: 'Yükleniyor...',
    agencyLevel: 'Ajans Seviyesi',
    search: 'Ara',
    msg: 'Mesaj Geliri',
    room: 'Oda Geliri',
    call: 'Arama Geliri',
    active: 'Aktif Süre',
    rewards: 'Ödül',
    bonus: 'Bonus',
  },
  ar: {
    title: 'TanChat/TanStar وكالة',
    login: 'تسجيل الدخول',
    account: 'الحساب',
    password: 'كلمة المرور',
    loginError: 'بيانات غير صالحة',
    dashboard: 'لوحة القيادة',
    rankings: 'الترتيب',
    accounts: 'الحسابات',
    logout: 'خروج',
    totalIncome: 'إجمالي الدخل',
    activeHosts: 'المضيفون النشطون',
    newHosts: 'مضيفون جدد',
    msgIncome: 'رسائل',
    roomGift: 'هدايا الغرفة',
    voice: 'صوت',
    video: 'فيديو',
    other: 'أخرى',
    week: 'أسبوع',
    allHosts: 'جميع المضيفين',
    newHostsLabel: 'مضيفون جدد',
    topHosts: 'أفضل المضيفين',
    name: 'الاسم',
    userno: 'رقم المستخدم',
    income: 'الدخل',
    level: 'المستوى',
    noData: 'لا توجد بيانات',
    loading: 'جار التحميل...',
    agencyLevel: 'مستوى الوكالة',
    search: 'بحث',
    msg: 'دخل الرسائل',
    room: 'دخل الغرفة',
    call: 'دخل المكالمات',
    active: 'الوقت النشط',
    rewards: 'المكافآت',
    bonus: 'المكافأة',
  },
  id: {
    title: 'TanChat/TanStar Agence',
    login: 'Masuk',
    account: 'Akun',
    password: 'Kata Sandi',
    loginError: 'Kredensial tidak valid',
    dashboard: 'Dasbor',
    rankings: 'Peringkat',
    accounts: 'Akun',
    logout: 'Keluar',
    totalIncome: 'Total Pendapatan',
    activeHosts: 'Host Aktif',
    newHosts: 'Host Baru',
    msgIncome: 'Pesan',
    roomGift: 'Hadiah Kamar',
    voice: 'Suara',
    video: 'Video',
    other: 'Lainnya',
    week: 'Minggu',
    allHosts: 'Semua Host',
    newHostsLabel: 'Host Baru',
    topHosts: 'Host Teratas',
    name: 'Nama',
    userno: 'userno',
    income: 'Pendapatan',
    level: 'Level',
    noData: 'Tidak ada data',
    loading: 'Memuat...',
    agencyLevel: 'Level Agencia',
    search: 'Cari',
    msg: 'Pendapatan Pesan',
    room: 'Pendapatan Kamar',
    call: 'Pendapatan Panggilan',
    active: 'Waktu Aktif',
    rewards: 'Hadiah',
    bonus: 'Bonus',
  },
}

const levelColors = {
  S: '#e74c3c', A: '#f39c12', B: '#9b59b6', C: '#3498db',
  D: '#2ecc71', E: '#1abc9c', F: '#95a5a6', G: '#7f8c8d', none: '#bdc3c7'
}

function getAgencyLevel(totalIncome) {
  if (totalIncome >= 5000000) return 'S'
  if (totalIncome >= 2000000) return 'A'
  if (totalIncome >= 500000) return 'B'
  if (totalIncome >= 100000) return 'C'
  if (totalIncome >= 50000) return 'D'
  if (totalIncome >= 10000) return 'E'
  if (totalIncome >= 1000) return 'F'
  if (totalIncome >= 1) return 'G'
  return 'none'
}

function getHostLevel(totalIncome) {
  if (totalIncome >= 500000) return 'S'
  if (totalIncome >= 200000) return 'A'
  if (totalIncome >= 50000) return 'B'
  if (totalIncome >= 10000) return 'C'
  if (totalIncome >= 5000) return 'D'
  if (totalIncome >= 1000) return 'E'
  if (totalIncome >= 1) return 'F'
  return 'none'
}

function formatMoney(n) {
  if (!n && n !== 0) return '0'
  return Math.floor(n).toLocaleString()
}

function formatTime(n) {
  if (!n && n !== 0) return '0'
  return Math.floor(n / 3600) + 'h'
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    // Success - silently done
  }).catch(() => {
    // Fallback for older browsers
    const textArea = document.createElement('textarea')
    textArea.value = text
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
  })
}

export default function App() {
  const [tab, setTab] = useState('dashboard')
  const [lang, setLang] = useState(() => localStorage.getItem('bd_lang') || 'zh')
  const [loggedIn, setLoggedIn] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loginAccount, setLoginAccount] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Dashboard data
  const [weeks, setWeeks] = useState([])
  const [selectedWeekIdx, setSelectedWeekIdx] = useState(-1) // -1 means not set yet
  const [weeklyStats, setWeeklyStats] = useState([])
  const [agencies, setAgencies] = useState([])
  const [selectedAgencyName, setSelectedAgencyName] = useState(null)
  const [agencyFilter, setAgencyFilter] = useState('')
  const [agencyInfo, setAgencyInfo] = useState(null)

  // Rankings
  const [rankingType, setRankingType] = useState('all')
  const [rankingPage, setRankingPage] = useState(1)
  const [hosts, setHosts] = useState([])
  const [allHosts, setAllHosts] = useState([])
  const [newHostsList, setNewHostsList] = useState([])
  const [topHostsList, setTopHostsList] = useState([])
  const [rankingWeekIdx, setRankingWeekIdx] = useState(0)
  const [searchUserNo, setSearchUserNo] = useState('')
  const [searchResult, setSearchResult] = useState(null)

  // Accounts
  const [accounts, setAccounts] = useState([])

  const t = translations[lang]

  // Restore session
  useEffect(() => {
    const saved = localStorage.getItem('bd_session')
    if (saved) {
      try {
        const user = JSON.parse(saved)
        setCurrentUser(user)
        setLoggedIn(true)
        const savedLang = localStorage.getItem('bd_lang')
        if (savedLang) setLang(savedLang)
        if (user.isAdmin) {
          fetch('/api/agencies-by-country').then(r => r.json()).then(d => {
            const all = Object.values(d.agenciesByCountry || {}).flat()
            setAgencies(all.sort())
          }).catch(console.error)
        } else if (user.allowedAgencies?.length === 1) {
          const agencyName = user.allowedAgencies[0]
          setSelectedAgencyName(agencyName)
          setRankingWeekIdx(0)
          // Fetch agency info
          fetch(`/api/agency-info/${encodeURIComponent(agencyName)}`)
            .then(r => r.json())
            .then(d => {
              if (d.agencyInfo) setAgencyInfo(d.agencyInfo)
            })
            .catch(console.error)
          // Trigger load after state update
          setTimeout(() => loadAgencyData(agencyName), 0)
        }
      } catch (e) {}
    }
  }, [])

  const handleLogin = async () => {
    if (!loginAccount || !loginPassword) return
    setLoading(true)
    setLoginError('')
    try {
      const res = await fetch('/api/validate-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account: loginAccount, password: loginPassword })
      })
      const data = await res.json()
      if (data.success && data.account) {
        setCurrentUser(data.account)
        setLoggedIn(true)
        localStorage.setItem('bd_session', JSON.stringify(data.account))
        localStorage.setItem('bd_lang', lang)
        if (data.account.allowedAgencies?.length === 1 && !data.account.isAdmin) {
          const agencyName = data.account.allowedAgencies[0]
          setSelectedAgencyName(agencyName)
          // Fetch agency info
          fetch(`/api/agency-info/${encodeURIComponent(agencyName)}`)
            .then(r => r.json())
            .then(d => {
              if (d.agencyInfo) setAgencyInfo(d.agencyInfo)
            })
            .catch(console.error)
          loadAgencyData(agencyName)
        } else if (data.account.isAdmin) {
          try {
            const agenciesRes = await fetch('/api/agencies-by-country')
            const agenciesData = await agenciesRes.json()
            const allAgencies = Object.values(agenciesData.agenciesByCountry || {}).flat()
            setAgencies(allAgencies.sort())
          } catch (e) { console.error(e) }
        }
      } else {
        setLoginError(t.loginError)
      }
    } catch (e) {
      setLoginError(t.loginError)
    }
    setLoading(false)
  }

  const loadAgencyData = async (agencyName, weekIdx) => {
    try {
      const weekRes = await fetch('/api/week-meta')
      const weekData = await weekRes.json()
      const weekNames = (weekData.weekMeta || []).map(w => w.weekName)
      setWeeks(weekNames)
      // Default to latest week (last index) if weekIdx not provided
      const targetIdx = weekIdx !== undefined ? weekIdx : (weekNames.length > 0 ? weekNames.length - 1 : 0)
      setSelectedWeekIdx(targetIdx)

      const guildRes = await fetch('/api/guild-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName, weekIndex: targetIdx })
      })
      const guildData = await guildRes.json()
      setWeeklyStats(guildData.weeklyStats || [])
      setAllHosts(guildData.hostRanking || [])
      setNewHostsList(guildData.newHosts || [])
      setTopHostsList((guildData.hostRanking || []).filter(h => h.topHostBonus > 0))

      // For rankings, use all hosts by default
      setHosts(guildData.hostRanking || [])
    } catch (e) { console.error(e) }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setLoggedIn(false)
    localStorage.removeItem('bd_session')
    setLoginAccount('')
    setLoginPassword('')
    setSelectedAgencyName(null)
    setWeeklyStats([])
  }

  const handleSelectAgency = (name) => {
    setSelectedAgencyName(name)
    // Fetch agency info from new endpoint
    fetch(`/api/agency-info/${encodeURIComponent(name)}`)
      .then(r => r.json())
      .then(d => {
        if (d.agencyInfo) {
          setAgencyInfo(d.agencyInfo)
        }
      })
      .catch(console.error)
    // Don't pass weekIdx - let loadAgencyData default to latest week
    loadAgencyData(name)
  }

  const loadAccounts = async () => {
    try {
      const res = await fetch('/api/accounts')
      const data = await res.json()
      setAccounts(data.accounts || [])
    } catch (e) { console.error(e) }
  }

  useEffect(() => {
    if (loggedIn && tab === 'accounts') loadAccounts()
  }, [tab, loggedIn])

  useEffect(() => {
    if (loggedIn && currentUser && currentUser.allowedAgencies?.length === 1) {
      loadAgencyData(currentUser.allowedAgencies[0])
    }
  }, [loggedIn, currentUser])

  const loadRankings = async (type, weekIdx) => {
    if (!selectedAgencyName) return
    try {
      // Fetch week metadata if not yet loaded
      let targetIdx = weekIdx !== undefined ? weekIdx : 0
      if (weeks.length === 0) {
        const weekRes = await fetch('/api/week-meta')
        const weekData = await weekRes.json()
        const weekNames = (weekData.weekMeta || []).map(w => w.weekName)
        setWeeks(weekNames)
        targetIdx = weekNames.length > 0 ? weekNames.length - 1 : 0
        setRankingWeekIdx(targetIdx)
      } else if (weekIdx === undefined) {
        targetIdx = weeks.length - 1
      }
      const res = await fetch('/api/guild-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName: selectedAgencyName, weekIndex: targetIdx })
      })
      const data = await res.json()
      setAllHosts(data.hostRanking || [])
      setNewHostsList(data.newHosts || [])
      setTopHostsList((data.hostRanking || []).filter(h => h.topHostBonus > 0))

      if (type === 'new') {
        setHosts(data.newHosts || [])
      } else if (type === 'top') {
        setHosts((data.hostRanking || []).filter(h => h.topHostBonus > 0))
      } else {
        setHosts(data.hostRanking || [])
      }
      setRankingPage(1)
    } catch (e) { console.error(e) }
  }

  const handleSearchHost = async () => {
    if (!searchUserNo.trim() || !selectedAgencyName) return
    try {
      const res = await fetch('/api/search-host', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName: selectedAgencyName, userNo: searchUserNo.trim() })
      })
      const data = await res.json()
      if (data.host) {
        setSearchResult(data.host)
        setSearchUserNo('')
      } else {
        setSearchResult(null)
        alert('Host not found')
      }
    } catch (e) { console.error(e) }
  }

  useEffect(() => {
    if (loggedIn && selectedAgencyName && tab === 'dashboard' && selectedWeekIdx >= 0) {
      loadAgencyData(selectedAgencyName, selectedWeekIdx)
    }
  }, [selectedWeekIdx, loggedIn, selectedAgencyName, tab])

  useEffect(() => {
    if (loggedIn && tab === 'rankings') {
      loadRankings(rankingType, rankingWeekIdx)
    }
  }, [tab, rankingType, loggedIn, rankingWeekIdx])

  // Build chart data (reversed so oldest week first)
  const chartData = [...weeklyStats].reverse()

  // Login screen
  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '32px', width: '100%', maxWidth: '360px', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}>
          <h1 style={{ fontSize: '22px', textAlign: 'center', marginBottom: '24px', color: '#333' }}>{t.title}</h1>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.account}</label>
            <input type="text" value={loginAccount} onChange={e => setLoginAccount(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.password}</label>
            <input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          {loginError && <p style={{ color: '#e74c3c', fontSize: '14px', marginBottom: '12px', textAlign: 'center' }}>{loginError}</p>}
          <button onClick={handleLogin} disabled={loading}
            style={{ width: '100%', padding: '14px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
            {loading ? t.loading : t.login}
          </button>
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px', justifyContent: 'center' }}>
            {Object.entries(translations).map(([code, trans]) => (
              <button key={code} onClick={() => setLang(code)}
                style={{ padding: '6px 12px', border: lang === code ? '2px solid #667eea' : '1px solid #ddd', borderRadius: '6px', background: lang === code ? '#667eea' : 'white', color: lang === code ? 'white' : '#666', fontSize: '12px', cursor: 'pointer' }}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Agency selection for admin
  if (currentUser?.isAdmin && !selectedAgencyName) {
    const filtered = agencies.filter(a => a.toLowerCase().includes(agencyFilter.toLowerCase()))
    return (
      <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
        <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '16px' }}>
          <div style={{ fontSize: '18px', fontWeight: '600' }}>{currentUser.account} - Select Agency</div>
        </div>
        <div style={{ padding: '16px' }}>
          <input type="text" value={agencyFilter} onChange={e => setAgencyFilter(e.target.value)} placeholder="Search agency..."
            style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', marginBottom: '12px' }} />
          <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', maxHeight: '60vh', overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', color: '#888' }}>No agencies found</div>
            ) : (
              filtered.map((name, idx) => (
                <div key={idx} onClick={() => handleSelectAgency(name)}
                  style={{ padding: '14px 16px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
                  <div style={{ fontSize: '15px', color: '#333' }}>{name}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    )
  }

  const currentStats = weeklyStats.length > 0 && weeks.length > 0 ? weeklyStats.find(s => s.weekName === weeks[selectedWeekIdx]) : null
  const level = currentStats ? getAgencyLevel(currentStats.totalIncome || 0) : 'none'
  const levelColor = levelColors[level] || levelColors.none

  // Get hosts for current ranking type
  const getCurrentHosts = () => {
    if (rankingType === 'new') return newHostsList
    if (rankingType === 'top') return topHostsList
    return allHosts
  }

  return (
    <div style={{ paddingBottom: '80px', minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '16px 16px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>{agencyInfo?.agencyName || selectedAgencyName || currentUser?.account}</div>
            {agencyInfo?.ownerUNO && <div style={{ fontSize: '11px', opacity: 0.8 }}>UNO: {agencyInfo.ownerUNO}</div>}
            {agencyInfo && (
              <div style={{ display: 'flex', gap: '8px', mt: '4px' }}>
                {agencyInfo.ownerWhatsapp && (
                  <button onClick={() => copyToClipboard(String(agencyInfo.ownerWhatsapp))}
                    style={{ padding: '2px 8px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '4px', color: 'white', fontSize: '10px', cursor: 'pointer' }}>
                    WhatsApp: {agencyInfo.ownerWhatsapp} ✂
                  </button>
                )}
                {agencyInfo.hostInvitationCode && (
                  <button onClick={() => copyToClipboard(agencyInfo.hostInvitationCode)}
                    style={{ padding: '2px 8px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '4px', color: 'white', fontSize: '10px', cursor: 'pointer' }}>
                    Code: {agencyInfo.hostInvitationCode} ✂
                  </button>
                )}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {currentUser?.isAdmin && (
              <button onClick={() => setSelectedAgencyName(null)} style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '6px', color: 'white', fontSize: '14px', cursor: 'pointer' }}>
                Change Agency
              </button>
            )}
            <button onClick={handleLogout} style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '6px', color: 'white', fontSize: '14px', cursor: 'pointer' }}>
              {t.logout}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '16px' }}>
        {tab === 'dashboard' && (
          <div>
            {/* Week Selector */}
            {weeks.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', pb: '12px', mb: '12px' }}>
                {weeks.map((w, i) => (
                  <button key={i} onClick={() => loadAgencyData(selectedAgencyName, i)}
                    style={{ padding: '8px 12px', border: '1px solid #e0e0e0', borderRadius: '6px', background: i === selectedWeekIdx ? '#667eea' : 'white', color: i === selectedWeekIdx ? 'white' : '#333', fontSize: '12px', whiteSpace: 'nowrap', cursor: 'pointer' }}>
                    {w}
                  </button>
                ))}
              </div>
            )}

            {/* Stats Grid */}
            {currentStats && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', mb: '12px' }}>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.totalIncome}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#667eea' }}>{formatMoney(currentStats.totalIncome)}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.activeHosts}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#3b82f6' }}>{currentStats.activeHosts}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.newHosts}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#14b8a6' }}>{currentStats.newHosts}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.msgIncome}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#f97316' }}>{formatMoney(currentStats.msgIncome)}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.roomGift}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#10b981' }}>{formatMoney(currentStats.roomGiftIncome)}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.voice}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#8b5cf6' }}>{formatMoney(currentStats.voiceIncome)}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.video}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#ec4899' }}>{formatMoney(currentStats.videoIncome)}</div>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>{t.other}</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', color: '#06b6d4' }}>{formatMoney(currentStats.otherIncome)}</div>
                </div>
              </div>
            )}

            {/* Trend Charts */}
            {chartData.length > 1 && (
              <>
                {/* Income Trend - with breakdown */}
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px', mb: '12px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', mb: '8px', color: '#333' }}>{t.totalIncome} Trend</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                      <XAxis dataKey="weekName" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} tickFormatter={v => formatMoney(v)} width={70} />
                      <Tooltip formatter={(v) => formatMoney(v)} />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                      <Line type="monotone" dataKey="totalIncome" stroke="#667eea" strokeWidth={2} dot={{ r: 2 }} name={t.totalIncome} />
                      <Line type="monotone" dataKey="msgIncome" stroke="#f97316" strokeWidth={1} dot={{ r: 0 }} name={t.msg} />
                      <Line type="monotone" dataKey="roomGiftIncome" stroke="#10b981" strokeWidth={1} dot={{ r: 0 }} name={t.room} />
                      <Line type="monotone" dataKey="voiceIncome" stroke="#8b5cf6" strokeWidth={1} dot={{ r: 0 }} name={t.voice} />
                      <Line type="monotone" dataKey="videoIncome" stroke="#ec4899" strokeWidth={1} dot={{ r: 0 }} name={t.video} />
                      <Line type="monotone" dataKey="otherIncome" stroke="#06b6d4" strokeWidth={1} dot={{ r: 0 }} name={t.other} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Hosts Trend - Active + New combined */}
                <div style={{ background: 'white', borderRadius: '12px', padding: '16px', mb: '12px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', mb: '8px', color: '#333' }}>Hosts Trend</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                      <XAxis dataKey="weekName" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} width={40} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                      <Line type="monotone" dataKey="activeHosts" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} name={t.activeHosts} />
                      <Line type="monotone" dataKey="newHosts" stroke="#14b8a6" strokeWidth={2} dot={{ r: 2 }} name={t.newHosts} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'rankings' && (
          <div>
            {/* Search userno */}
            <div style={{ display: 'flex', gap: '8px', mb: '12px' }}>
              <input type="text" value={searchUserNo} onChange={e => setSearchUserNo(e.target.value)} placeholder="Enter userno to search"
                style={{ flex: 1, padding: '10px 12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} />
              <button onClick={handleSearchHost}
                style={{ padding: '10px 16px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
                {t.search}
              </button>
            </div>

            {/* Search result */}
            {searchResult && (
              <div style={{ background: 'white', borderRadius: '12px', padding: '16px', mb: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: '8px' }}>
                  <div style={{ fontSize: '15px', fontWeight: '600' }}>{searchResult.userName}</div>
                  <button onClick={() => setSearchResult(null)} style={{ padding: '4px 8px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>Clear</button>
                </div>
                <div style={{ fontSize: '12px', color: '#666', mb: '4px' }}>userno: {searchResult.userNo}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  <div><span style={{ color: '#888' }}>{t.income}:</span> {formatMoney(searchResult.totalIncome)}</div>
                  <div><span style={{ color: '#888' }}>{t.msg}:</span> {formatMoney(searchResult.msgIncome)}</div>
                  <div><span style={{ color: '#888' }}>{t.room}:</span> {formatMoney(searchResult.roomIncome)}</div>
                  <div><span style={{ color: '#888' }}>{t.call}:</span> {formatMoney(searchResult.callIncome)}</div>
                  <div><span style={{ color: '#888' }}>{t.active}:</span> {formatTime(searchResult.activeTime)}</div>
                  <div><span style={{ color: '#888' }}>{t.rewards}:</span> {formatMoney(searchResult.hostRewards)}</div>
                </div>
              </div>
            )}

            {/* Week Selector for Rankings */}
            {weeks.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', mb: '12px' }}>
                {weeks.map((w, i) => (
                  <button key={i} onClick={() => { setRankingWeekIdx(i); loadRankings(rankingType, i) }}
                    style={{ padding: '8px 12px', border: '1px solid #e0e0e0', borderRadius: '6px', background: i === rankingWeekIdx ? '#667eea' : 'white', color: i === rankingWeekIdx ? 'white' : '#333', fontSize: '12px', whiteSpace: 'nowrap', cursor: 'pointer' }}>
                    {w}
                  </button>
                ))}
              </div>
            )}

            {/* Ranking type tabs */}
            <div style={{ display: 'flex', gap: '8px', mb: '12px' }}>
              {[['all', t.allHosts, allHosts.length], ['new', t.newHostsLabel, newHostsList.length], ['top', t.topHosts, topHostsList.length]].map(([type, label, count]) => (
                <button key={type} onClick={() => {
                  setRankingType(type)
                  if (type === 'new') setHosts(newHostsList)
                  else if (type === 'top') setHosts(topHostsList)
                  else setHosts(allHosts)
                  setRankingPage(1)
                }}
                  style={{ flex: 1, padding: '10px', border: '1px solid #e0e0e0', borderRadius: '8px', background: rankingType === type ? '#667eea' : 'white', color: rankingType === type ? 'white' : '#333', fontSize: '14px', cursor: 'pointer' }}>
                  {label} ({count})
                </button>
              ))}
            </div>

            {/* Host list with more details */}
            <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden' }}>
              {hosts.length === 0 ? (
                <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>{t.noData}</div>
              ) : (
                hosts.slice((rankingPage - 1) * 20, rankingPage * 20).map((h, idx) => {
                  const hLevel = getHostLevel(h.totalIncome)
                  const hLevelColor = levelColors[hLevel] || levelColors.none
                  return (
                  <div key={h.userNo} style={{ padding: '12px 16px', borderBottom: '1px solid #eee' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: '6px' }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ background: hLevelColor, color: 'white', padding: '1px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: '600' }}>{hLevel}</span>
                          <div style={{ fontSize: '15px', fontWeight: '500', color: '#333', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.userName}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '12px', color: '#888', fontFamily: 'monospace' }}>{h.userNo}</span>
                          <button onClick={() => copyToClipboard(h.userNo)}
                            style={{ padding: '2px 6px', background: '#e0e0e0', border: 'none', borderRadius: '4px', fontSize: '10px', cursor: 'pointer' }}>Copy</button>
                        </div>
                        <div style={{ fontSize: '11px', color: '#888' }}>{h.region || '-'} | {h.certification || '-'}</div>
                      </div>
                      <div style={{ textAlign: 'right', ml: '8px' }}>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: '#667eea' }}>{formatMoney(h.totalIncome)}</div>
                        {h.topHostBonus > 0 && <div style={{ fontSize: '11px', color: '#e74c3c', fontWeight: '500' }}>TOP {formatMoney(h.topHostBonus)}</div>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '11px', color: '#666' }}>
                      <span>{t.msg}: {formatMoney(h.msgIncome)}</span>
                      <span>{t.room}: {formatMoney(h.roomIncome)}</span>
                      <span>{t.call}: {formatMoney(h.callIncome)}</span>
                      <span>{t.active}: {formatTime(h.activeTime)}</span>
                    </div>
                    {h.hostRewards > 0 && (
                      <div style={{ fontSize: '11px', color: '#10b981', mt: '4px' }}>{t.rewards}: {formatMoney(h.hostRewards)}</div>
                    )}
                  </div>
                  )
                })
              )}
            </div>

            {/* Pagination */}
            {hosts.length > 20 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', mt: '12px' }}>
                <button onClick={() => setRankingPage(p => Math.max(1, p - 1))} disabled={rankingPage === 1}
                  style={{ padding: '8px 16px', border: '1px solid #667eea', borderRadius: '6px', background: 'white', color: '#667eea', cursor: rankingPage === 1 ? 'not-allowed' : 'pointer' }}>&lt;</button>
                <span style={{ padding: '8px 12px', fontSize: '14px', color: '#666' }}>{rankingPage} / {Math.ceil(hosts.length / 20)}</span>
                <button onClick={() => setRankingPage(p => Math.min(Math.ceil(hosts.length / 20), p + 1))} disabled={rankingPage >= Math.ceil(hosts.length / 20)}
                  style={{ padding: '8px 16px', border: '1px solid #667eea', borderRadius: '6px', background: 'white', color: '#667eea', cursor: rankingPage >= Math.ceil(hosts.length / 20) ? 'not-allowed' : 'pointer' }}>&gt;</button>
              </div>
            )}
          </div>
        )}

        {tab === 'accounts' && (
          <div>
            {!currentUser?.isAdmin ? (
              <div style={{ background: 'white', borderRadius: '12px', padding: '24px', textAlign: 'center', color: '#888' }}>
                Admin only
              </div>
            ) : (
              <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden' }}>
                {accounts.map(acc => (
                  <div key={acc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid #eee' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: '500' }}>{acc.account} {acc.isAdmin && <span style={{ color: '#667eea', fontSize: '12px' }}>(Admin)</span>}</div>
                      <div style={{ fontSize: '12px', color: '#888', fontFamily: 'monospace' }}>{acc.password}</div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#888' }}>{acc.allowedAgencies?.join(', ') || 'All'}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #eee', display: 'flex', zIndex: 100 }}>
        {[
          ['dashboard', t.dashboard, '⌂'],
          ['rankings', t.rankings, '★'],
          ['accounts', t.accounts, '⚙'],
        ].map(([id, label, icon]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ flex: 1, padding: '12px 8px', border: 'none', background: tab === id ? '#667eea' : 'white', color: tab === id ? 'white' : '#888', fontSize: '11px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
            <span style={{ fontSize: '20px' }}>{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}