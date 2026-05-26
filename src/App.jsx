import { useState, useRef, useEffect } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

const translations = {
  zh: {
    title: 'TanChat/TanStar 公会系统',
    loginTitle: '登录',
    account: '账号',
    password: '密码',
    login: '登录',
    loginError: '账号或密码错误',
    uploadData: '上传数据',
    uploadHint: '点击或拖拽上传Excel文件',
    uploadFormat: '支持.xlsx格式，可上传多个文件',
    uploadedFiles: '已上传文件',
    agencyInfo: '公会信息',
    agencyInfoHint: '上传公会信息表',
    remove: '删除',
    clearAll: '清除所有数据',
    logout: '退出登录',
    selectAgency: '选择公会登录',
    allCountries: '所有国家',
    searchPlaceholder: '搜索公会名称...',
    backToSelection: '返回公会选择',
    dataOverview: '数据概览',
    hostTrend: '主播趋势',
    incomeTrend: '收入趋势',
    hostRewards: '主播奖励',
    topHostBonus: 'TOP主播奖励',
    activeHosts: '活跃主播(收入>0)',
    newHosts: '新主播',
    totalIncome: '总收入',
    msgIncome: '消息收入',
    roomGiftIncome: '房间礼物收入',
    voiceIncome: '语音收入',
    videoIncome: '视频收入',
    otherIncome: '其他收入(1v1礼物)',
    hostRanking: '主播收入排名',
    searchPlaceholder2: '输入userno搜索主播',
    search: '搜索',
    clear: '清除',
    allHosts: '所有主播(收入>0)',
    newHostsLabel: '新主播',
    topHostsLabel: 'TOP主播',
    name: '名称',
    userno: 'userno',
    certification: '认证',
    region: '地区',
    bindTime: '绑定时间',
    totalIncome2: '总收入',
    msgIncome2: '消息收入',
    roomIncome: '房间收入',
    callIncome: '通话收入',
    otherIncome2: '其他收入(1v1礼物)',
    activeTime: '活跃时长',
    weeklyData: '每周数据',
    week: '周',
    hostNotFound: '未找到该主播或不在此公会',
    accountManagement: '账号管理',
    addAccount: '添加账号',
    editAccount: '编辑账号',
    deleteAccount: '删除',
    allowedCountries: '允许国家',
    allowedAgencies: '允许公会',
    selectCountries: '选择国家...',
    selectAgencies: '选择公会...',
    noAgencies: '没有可选择的公会',
    confirmDelete: '确定要删除此账号吗？',
    accountAdded: '账号添加成功',
    accountUpdated: '账号更新成功',
    accountDeleted: '账号删除成功',
    page: '第',
    of: '页，共',
    dataLoading: '数据加载中...',
    dataReady: '就绪',
    goTo: '跳转',
    agencyLevel: '公会等级',
    hostLevel: '主播等级',
  },
  en: {
    title: 'TanChat/TanStar Agency System',
    loginTitle: 'Login',
    account: 'Account',
    password: 'Password',
    login: 'Login',
    loginError: 'Invalid account or password',
    uploadData: 'Upload Data',
    uploadHint: 'Click or drag to upload Excel files',
    uploadFormat: 'Supports .xlsx format, multiple files allowed',
    uploadedFiles: 'Uploaded Files',
    agencyInfo: 'Agency Info',
    agencyInfoHint: 'Upload agency info sheet',
    remove: 'Remove',
    clearAll: 'Clear All Data',
    selectAgency: 'Select Agency to Login',
    allCountries: 'All Countries',
    searchPlaceholder: 'Search agency name or userno...',
    backToSelection: 'Back to Agency Selection',
    dataOverview: 'Data Overview',
    hostTrend: 'Host Trend',
    incomeTrend: 'Income Trend',
    hostRewards: 'Host Rewards',
    topHostBonus: 'TOP Host Bonus',
    activeHosts: 'Active Hosts (income>0)',
    newHosts: 'New Hosts',
    totalIncome: 'Total Income',
    msgIncome: 'Msg Income',
    roomGiftIncome: 'Room Gift Income',
    voiceIncome: 'Voice Income',
    videoIncome: 'Video Income',
    otherIncome: 'Other Income(1v1 gifts)',
    hostRanking: 'Host Income Ranking',
    searchPlaceholder2: 'Enter userno to search host',
    search: 'Search',
    clear: 'Clear',
    allHosts: 'All Hosts(income>0)',
    newHostsLabel: 'New Hosts(income>0)',
    topHostsLabel: 'TOP Host',
    name: 'Name',
    userno: 'userno',
    certification: 'certification',
    region: 'region',
    bindTime: 'bindTime',
    totalIncome2: 'Total Income',
    msgIncome2: 'Msg Income',
    roomIncome: 'Room Income',
    callIncome: 'Call Income',
    otherIncome2: 'Other Income(1v1 gifts)',
    activeTime: 'Active Time',
    weeklyData: 'Weekly Data',
    week: 'Week',
    hostNotFound: 'Host not found or not in this agency',
    accountManagement: 'Account Management',
    addAccount: 'Add Account',
    editAccount: 'Edit Account',
    deleteAccount: 'Delete',
    allowedCountries: 'Allowed Countries',
    allowedAgencies: 'Allowed Agencies',
    selectCountries: 'Select countries...',
    selectAgencies: 'Select agencies...',
    noAgencies: 'No agencies available for selection',
    confirmDelete: 'Are you sure you want to delete this account?',
    accountAdded: 'Account added successfully',
    accountUpdated: 'Account updated successfully',
    accountDeleted: 'Account deleted successfully',
    page: 'Page',
    of: 'of',
    dataLoading: 'Data loading...',
    dataReady: 'Ready',
    goTo: 'Go',
    agencyLevel: 'Agency Level',
    hostLevel: 'Host Level',
  },
  tr: {
    title: 'TanChat/TanStar Ajans Sistemi',
    loginTitle: 'Giriş',
    account: 'Hesap',
    password: 'Şifre',
    login: 'Giriş Yap',
    loginError: 'Geçersiz hesap veya şifre',
    uploadData: 'Veri Yükle',
    uploadHint: 'Excel dosyalarını yüklemek için tıklayın veya sürükleyin',
    uploadFormat: '.xlsx formatı destekler, birden fazla dosya izin verilir',
    uploadedFiles: 'Yüklenen Dosyalar',
    agencyInfo: 'Ajans Bilgisi',
    agencyInfoHint: 'Ajans bilgi sayfasını yükle',
    remove: 'Kaldır',
    clearAll: 'Tüm Verileri Temizle',
    logout: 'Çıkış',
    selectAgency: 'Giriş Yapmak için Ajans Seçin',
    allCountries: 'Tüm Ülkeler',
    searchPlaceholder: 'Ajans adı ara...',
    backToSelection: 'Ajans Seçimine Geri Dön',
    dataOverview: 'Veri Özeti',
    hostTrend: 'Sunucu Trendi',
    incomeTrend: 'Gelir Trendi',
    hostRewards: 'Sunucu Ödülleri',
    topHostBonus: 'TOP Sunucu Bonusu',
    activeHosts: 'Aktif Sunucular (gelir>0)',
    newHosts: 'Yeni Sunucular',
    totalIncome: 'Toplam Gelir',
    msgIncome: 'Mesaj Geliri',
    roomGiftIncome: 'Oda Hediyesi Geliri',
    voiceIncome: 'Ses Geliri',
    videoIncome: 'Video Geliri',
    otherIncome: 'Diğer Gelir',
    hostRanking: 'Sunucu Gelir Sıralaması',
    searchPlaceholder2: 'Sunucu aramak için userno girin',
    search: 'Ara',
    clear: 'Temizle',
    allHosts: 'Tüm Sunucular(income>0)',
    newHostsLabel: 'Yeni Sunucular',
    topHostsLabel: 'TOP Sunucu',
    name: 'İsim',
    userno: 'userno',
    certification: 'sertifika',
    region: 'bölge',
    bindTime: 'bağlamaZamani',
    totalIncome2: 'Toplam Gelir',
    msgIncome2: 'Mesaj Geliri',
    roomIncome: 'Oda Geliri',
    callIncome: 'Arama Geliri',
    otherIncome2: 'Diğer Gelir',
    activeTime: 'Aktif Zaman',
    weeklyData: 'Haftalık Veri',
    week: 'Hafta',
    hostNotFound: 'Sunucu bulunamadı veya bu ajansta yok',
    accountManagement: 'Hesap Yönetimi',
    addAccount: 'Hesap Ekle',
    editAccount: 'Hesap Düzenle',
    deleteAccount: 'Sil',
    allowedCountries: 'İzin Verilen Ülkeler',
    allowedAgencies: 'İzin Verilen Ajanslar',
    selectCountries: 'Ülke seçin...',
    selectAgencies: 'Ajans seçin...',
    noAgencies: 'Seçim için ajans yok',
    confirmDelete: 'Bu hesabı silmek istediğinizden emin misiniz?',
    accountAdded: 'Hesap başarıyla eklendi',
    accountUpdated: 'Hesap başarıyla güncellendi',
    accountDeleted: 'Hesap başarıyla silindi',
    page: 'Sayfa',
    of: '/',
    dataLoading: 'Veri yükleniyor...',
    dataReady: 'Hazır',
    goTo: 'Git',
    agencyLevel: 'Ajans Seviyesi',
    hostLevel: 'Sunucu Seviyesi',
  },
  ar: {
    title: 'نظام TanChat/TanStar',
    loginTitle: 'تسجيل الدخول',
    account: 'الحساب',
    password: 'كلمة المرور',
    login: 'دخول',
    loginError: 'حساب أو كلمة مرور غير صحيحة',
    uploadData: 'رفع البيانات',
    uploadHint: 'انقر أو اسحب لرفع ملفات Excel',
    uploadFormat: 'يدعم تنسيق .xlsx، مسموح بعدة ملفات',
    uploadedFiles: 'الملفات المرفوعة',
    agencyInfo: 'معلوماتAgency',
    agencyInfoHint: 'رفع معلوماتAgency',
    clearAll: 'مسح جميع البيانات',
    logout: 'خروج',
    selectAgency: 'اخترagency لتسجيل الدخول',
    allCountries: 'جميع الدول',
    searchPlaceholder: 'البحث عن اسم agency...',
    backToSelection: 'العودة لاختيار agency',
    dataOverview: 'نظرة عامة على البيانات',
    hostTrend: 'اتجاه المضيفين',
    incomeTrend: 'اتجاه الدخل',
    hostRewards: 'مكافآت المضيفين',
    topHostBonus: 'مكافأة أفضل مضيف',
    activeHosts: 'المضيفون النشطون (دخل>0)',
    newHosts: 'مضيفون جدد',
    totalIncome: 'إجمالي الدخل',
    msgIncome: 'دخل الرسائل',
    roomGiftIncome: 'دخل هدايا الغرفة',
    voiceIncome: 'دخل الصوت',
    videoIncome: 'دخل الفيديو',
    otherIncome: 'دخل آخر',
    hostRanking: 'تصنيف دخل المضيفين',
    searchPlaceholder2: 'أدخل userno للبحث عن مضيف',
    search: 'بحث',
    clear: 'مسح',
    allHosts: 'جميع المضيفين(income>0)',
    newHostsLabel: 'مضيفون جدد',
    topHostsLabel: 'أفضل مضيف',
    name: 'الاسم',
    userno: 'userno',
    certification: 'الشهادة',
    region: 'المنطقة',
    bindTime: 'وقت الربط',
    totalIncome2: 'إجمالي الدخل',
    msgIncome2: 'دخل الرسائل',
    roomIncome: 'دخل الغرفة',
    callIncome: 'دخل الاتصال',
    otherIncome2: 'دخل آخر',
    activeTime: 'الوقت النشط',
    weeklyData: 'البيانات الأسبوعية',
    week: 'أسبوع',
    hostNotFound: 'المضيف غير موجود أو ليس في هذه الوكالة',
    accountManagement: 'إدارة الحسابات',
    addAccount: 'إضافة حساب',
    editAccount: 'تعديل الحساب',
    deleteAccount: 'حذف',
    allowedCountries: 'الدول المسموح بها',
    allowedAgencies: 'الوكالات المسموح بها',
    selectCountries: 'اختر الدول...',
    selectAgencies: 'اختر الوكالات...',
    noAgencies: 'لا توجد وكالات متاحة للاختيار',
    confirmDelete: 'هل أنت متأكد من حذف هذا الحساب؟',
    accountAdded: 'تمت إضافة الحساب بنجاح',
    accountUpdated: 'تم تحديث الحساب بنجاح',
    accountDeleted: 'تم حذف الحساب بنجاح',
    page: 'صفحة',
    of: 'من',
    dataLoading: 'جاري تحميل البيانات...',
    dataReady: 'جاهز',
    goTo: 'انتقل',
    agencyLevel: 'مستوى الوكالة',
    hostLevel: 'مستوى المضيف',
  },
  id: {
    title: 'Sistem Agen TanChat/TanStar',
    loginTitle: 'Masuk',
    account: 'Akun',
    password: 'Kata Sandi',
    login: 'Masuk',
    loginError: 'Akun atau kata sandi tidak valid',
    uploadData: 'Unggah Data',
    uploadHint: 'Klik atau seret untuk mengunggah file Excel',
    uploadFormat: 'Mendukung format .xlsx, beberapa file diizinkan',
    uploadedFiles: 'File yang Diunggah',
    agencyInfo: 'Info Agencia',
    agencyInfoHint: 'Unggah info agency',
    clearAll: 'Hapus Semua Data',
    logout: 'Keluar',
    selectAgency: 'Pilih Agencia untuk Masuk',
    allCountries: 'Semua Negara',
    searchPlaceholder: 'Cari nama agencia...',
    backToSelection: 'Kembali ke Pemilihan Agencia',
    dataOverview: 'Ringkasan Data',
    hostTrend: 'Tren Host',
    incomeTrend: 'Tren Pendapatan',
    hostRewards: 'Hadiah Host',
    topHostBonus: 'Bonus Host Teratas',
    activeHosts: 'Host Aktif (pendapatan>0)',
    newHosts: 'Host Baru',
    totalIncome: 'Total Pendapatan',
    msgIncome: 'Pendapatan Pesan',
    roomGiftIncome: 'Pendapatan Hadiah Ruangan',
    voiceIncome: 'Pendapatan Suara',
    videoIncome: 'Pendapatan Video',
    otherIncome: 'Pendapatan Lainnya',
    hostRanking: 'Peringkat Pendapatan Host',
    searchPlaceholder2: 'Masukkan userno untuk mencari host',
    search: 'Cari',
    clear: 'Bersihkan',
    allHosts: 'Semua Host(income>0)',
    newHostsLabel: 'Host Baru',
    topHostsLabel: 'TOP Host',
    name: 'Nama',
    userno: 'userno',
    certification: 'sertifikasi',
    region: 'region',
    bindTime: 'waktuikat',
    totalIncome2: 'Total Pendapatan',
    msgIncome2: 'Pendapatan Pesan',
    roomIncome: 'Pendapatan Ruangan',
    callIncome: 'Pendapatan Panggilan',
    otherIncome2: 'Pendapatan Lainnya',
    activeTime: 'Waktu Aktif',
    weeklyData: 'Data Mingguan',
    week: 'Minggu',
    hostNotFound: 'Host tidak ditemukan atau tidak ada di agencia ini',
    accountManagement: 'Manajemen Akun',
    addAccount: 'Tambah Akun',
    editAccount: 'Edit Akun',
    deleteAccount: 'Hapus',
    allowedCountries: 'Negara yang Diizinkan',
    allowedAgencies: 'Agensi yang Diizinkan',
    selectCountries: 'Pilih negara...',
    selectAgencies: 'Pilih agensi...',
    noAgencies: 'Tidak ada agensi tersedia untuk dipilih',
    confirmDelete: 'Apakah Anda yakin ingin menghapus akun ini?',
    accountAdded: 'Akun berhasil ditambahkan',
    accountUpdated: 'Akun berhasil diperbarui',
    accountDeleted: 'Akun berhasil dihapus',
    page: 'Halaman',
    of: 'dari',
    dataLoading: 'Memuat data...',
    dataReady: 'Siap',
    goTo: 'Pergi',
    agencyLevel: 'Level Agen',
    hostLevel: 'Level Host',
  }
}

const languages = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'ar', label: 'العربية' },
  { code: 'id', label: 'Bahasa Indonesia' },
]

function App() {
  const [agencies, setAgencies] = useState([])
  const [agenciesByCountry, setAgenciesByCountry] = useState({})
  const [countries, setCountries] = useState([])
  const [countryFilter, setCountryFilter] = useState('')
  const [selectedAgency, setSelectedAgency] = useState(null)
  const [agencyInfo, setAgencyInfo] = useState({ country: '', ownerWhatsapp: '', hostInvitationCode: '', agencyOwnerUNO: '' })
  const [weekMeta, setWeekMeta] = useState([])
  const [selectedWeek, setSelectedWeek] = useState(null)
  const [weeklyStats, setWeeklyStats] = useState([])
  const [hostRanking, setHostRanking] = useState([])
  const [searchUserNo, setSearchUserNo] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [dragover, setDragover] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [agencySearch, setAgencySearch] = useState('')
  const [usernoLookup, setUsernoLookup] = useState(null)
  const [rankingTab, setRankingTab] = useState('all')
  const [newHosts, setNewHosts] = useState([])
  const [topHosts, setTopHosts] = useState([])
  const [rankingWeekIndex, setRankingWeekIndex] = useState(0)
  const [hostPage, setHostPage] = useState(1)
  const [lang, setLang] = useState('zh')
  const [agencyPage, setAgencyPage] = useState({})
  const [agencyInfoUploaded, setAgencyInfoUploaded] = useState(false)
  const [accounts, setAccounts] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [showAccountModal, setShowAccountModal] = useState(false)
  const [editingAccount, setEditingAccount] = useState(null)
  const [accountForm, setAccountForm] = useState({ account: '', password: '', allowedCountries: [], allowedAgencies: [] })
  const [accountMessage, setAccountMessage] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loginAccount, setLoginAccount] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [autoSelectedAgency, setAutoSelectedAgency] = useState(false)
  const [accountPage, setAccountPage] = useState(1)
  const [accountSearch, setAccountSearch] = useState('')
  const hostsPerPage = 20
  const fileInputRef = useRef(null)
  const agencyInfoInputRef = useRef(null)

  const t = translations[lang]

  const handleAgencyInfoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/agency-info', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.success) {
        setAgencyInfoUploaded(true)
        localStorage.setItem('bd_agency_info', 'true')

        const agenciesRes = await fetch('/api/agencies-by-country')
        const agenciesData = await agenciesRes.json()
        const allAgencies = Object.values(agenciesData.agenciesByCountry || {}).flat()
        setAgencies(allAgencies.sort())
      }
    } catch (error) {
      console.error('Agency info upload error:', error)
    }

    if (agencyInfoInputRef.current) agencyInfoInputRef.current.value = ''
  }

  useEffect(() => {
    const cached = localStorage.getItem('bd_agency_meta')
    if (cached) {
      try {
        const data = JSON.parse(cached)
        setUploadedFiles(data.fileNames || [])
      } catch (e) {
        console.error('Failed to load cached meta:', e)
      }
    }
    const savedLang = localStorage.getItem('bd_lang') || 'zh'
    setLang(savedLang)

    // Restore session from localStorage
    const savedSession = localStorage.getItem('bd_session')
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession)
        if (session.loggedIn && session.currentUser) {
          setLoggedIn(true)
          setCurrentUser(session.currentUser)
          setAutoSelectedAgency(session.autoSelectedAgency || false)
          setSelectedAgency(session.selectedAgency || null)
          setSelectedWeek(session.selectedWeek || null)
          setAgencyInfo(session.agencyInfo || { country: '', ownerWhatsapp: '', hostInvitationCode: '', agencyOwnerUNO: '' })
          // Fetch weekMeta and reload agency data
          fetch('/api/week-meta')
            .then(res => res.json())
            .then(data => {
              const meta = data.weekMeta || []
              setWeekMeta(meta)
              // If we have a selectedAgency, fetch its data
              if (session.selectedAgency) {
                const weekIndex = session.selectedWeek
                  ? meta.findIndex(w => w.weekName === session.selectedWeek)
                  : meta.length - 1
                if (weekIndex >= 0) {
                  setSelectedWeek(meta[weekIndex].weekName)
                  loadRankingData(session.selectedAgency, weekIndex)
                  // Also fetch agency info
                  fetch('/api/agency-lookup', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ agencyName: session.selectedAgency })
                  }).then(res => res.json()).then(info => setAgencyInfo(info))
                }
              }
            })
        }
      } catch (e) {
        console.error('Failed to restore session:', e)
      }
    }

    if (localStorage.getItem('bd_agency_info') === 'true') {
      setAgencyInfoUploaded(true)
      fetch('/api/agencies-by-country')
        .then(res => res.json())
        .then(data => {
          setAgenciesByCountry(data.agenciesByCountry || {})
          setCountries(Object.keys(data.agenciesByCountry || {}).sort())
          const allAgencies = Object.values(data.agenciesByCountry || {}).flat()
          setAgencies(allAgencies.sort())
        })
        .catch(err => console.error('Failed to fetch agencies:', err))
    }
  }, [])

  useEffect(() => {
    if (uploadedFiles.length > 0) {
      localStorage.setItem('bd_agency_meta', JSON.stringify({ fileNames: uploadedFiles }))
    }
  }, [uploadedFiles])

  useEffect(() => {
    localStorage.setItem('bd_lang', lang)
  }, [lang])

  // Save session to localStorage
  useEffect(() => {
    if (loggedIn && currentUser) {
      localStorage.setItem('bd_session', JSON.stringify({
        loggedIn,
        currentUser,
        autoSelectedAgency,
        selectedAgency,
        selectedWeek,
        agencyInfo
      }))
    } else {
      localStorage.removeItem('bd_session')
    }
  }, [loggedIn, currentUser, autoSelectedAgency, selectedAgency, selectedWeek, agencyInfo])

  useEffect(() => {
    if (loggedIn && currentUser?.isAdmin) {
      fetchAccounts()
    }
  }, [loggedIn, currentUser])

  useEffect(() => {
    const fetchAgenciesByCountry = async () => {
      try {
        const res = await fetch('/api/agencies-by-country')
        const data = await res.json()
        setAgenciesByCountry(data.agenciesByCountry || {})
        setCountries(Object.keys(data.agenciesByCountry || {}).sort())
      } catch (error) {
        console.error('Failed to fetch agencies by country:', error)
      }
    }
    fetchAgenciesByCountry()
  }, [agencyInfoUploaded])

  const handleFileUpload = async (e) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const formData = new FormData()
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i])
    }

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()

      const existingWeekNames = weekMeta.map(w => w.weekName)
      const newWeekMeta = data.weekMeta.filter(w => !existingWeekNames.includes(w.weekName))
      const allWeekMeta = [...weekMeta, ...newWeekMeta].sort((a, b) => {
        const parseWeekStart = (name) => {
          const parts = name.split('-')[0].split('.')
          const month = parseInt(parts[0])
          const day = parseInt(parts[1])
          const year = month === 12 ? 2025 : 2026
          return new Date(year, month - 1, day)
        }
        return parseWeekStart(a.weekName) - parseWeekStart(b.weekName)
      })

      const newAgencies = [...new Set([...agencies, ...data.guilds])].sort()

      setWeekMeta(allWeekMeta)
      setAgencies(newAgencies)
      setUploadedFiles(prev => [...prev, ...data.fileNames])
      setSelectedWeek(allWeekMeta[allWeekMeta.length - 1]?.weekName || null)
    } catch (error) {
      console.error('Upload error:', error)
    }

    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleDragOver = (e) => { e.preventDefault(); setDragover(true) }
  const handleDragLeave = () => setDragover(false)
  const handleDrop = (e) => { e.preventDefault(); setDragover(false); handleFileUpload(e) }

  const removeFile = (fileName) => {
    setUploadedFiles(prev => prev.filter(f => f !== fileName))
    if (uploadedFiles.length <= 1) clearAllData()
  }

  const clearAllData = () => {
    setWeekMeta([])
    setAgencies([])
    setUploadedFiles([])
    setSelectedWeek(null)
    setSelectedAgency(null)
    setWeeklyStats([])
    setHostRanking([])
    setNewHosts([])
    setSearchResult(null)
    setRankingWeekIndex(0)
    localStorage.removeItem('bd_agency_meta')
    fetch('/api/clear-cache', { method: 'POST' }).catch(() => {})
  }

  const selectAgency = async (agency, explicitWeekIndex) => {
    setSelectedAgency(agency)
    setSearchResult(null)
    setSearchUserNo('')
    setRankingTab('all')
    // Use explicit weekIndex if provided, otherwise find latest from weekMeta
    let latestWeekIndex = explicitWeekIndex !== undefined ? explicitWeekIndex : weekMeta.length - 1
    if (latestWeekIndex < 0) latestWeekIndex = 0
    setRankingWeekIndex(latestWeekIndex)
    setHostPage(1)

    try {
      const res = await fetch('/api/agency-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName: agency })
      })
      const data = await res.json()
      setAgencyInfo(data)
    } catch (error) {
      console.error('Agency info error:', error)
    }

    await loadRankingData(agency, latestWeekIndex)
  }

  const loadRankingData = async (agency, weekIndex) => {
    try {
      const res = await fetch('/api/guild-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName: agency, weekIndex })
      })
      const data = await res.json()
      setWeeklyStats(data.weeklyStats)
      setHostRanking(data.hostRanking)
      setNewHosts(data.newHosts || [])
      setTopHosts(data.hostRanking.filter(h => h.topHostBonus > 0) || [])
    } catch (error) {
      console.error('Agency data error:', error)
    }
  }

  const handleLogin = async () => {
    try {
      const res = await fetch('/api/validate-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account: loginAccount, password: loginPassword })
      })
      const data = await res.json()
      if (data.success) {
        setLoggedIn(true)
        setLoginError('')
        setCurrentUser(data.account)
        // Auto-login for sub-accounts with single agency assignment
        const accountData = data.account
        if (!accountData.isAdmin && accountData.allowedAgencies?.length === 1 && (!accountData.allowedCountries || accountData.allowedCountries.length === 0)) {
          setAutoSelectedAgency(true)
          // Fetch weekMeta first before selecting agency
          fetch('/api/agencies-by-country')
            .then(res => res.json())
            .then(data => {
              setAgenciesByCountry(data.agenciesByCountry || {})
              setCountries(Object.keys(data.agenciesByCountry || {}).sort())
              const allAgencies = Object.values(data.agenciesByCountry || {}).flat()
              setAgencies(allAgencies.sort())
              // Now load week meta from any uploaded file
              return fetch('/api/week-meta')
            })
            .then(res => res.json())
            .then(data => {
              setWeekMeta(data.weekMeta || [])
              const lastWeekIndex = data.weekMeta?.length > 0 ? data.weekMeta.length - 1 : 0
              const lastWeek = data.weekMeta?.length > 0 ? data.weekMeta[data.weekMeta.length - 1].weekName : null
              if (lastWeek) setSelectedWeek(lastWeek)
              // Now select the agency with the week index
              setTimeout(() => {
                selectAgency(accountData.allowedAgencies[0], lastWeekIndex)
              }, 100)
            })
            .catch(err => console.error('Auto login error:', err))
        }
      } else {
        setLoginError(t.loginError)
      }
    } catch (error) {
      console.error('Login error:', error)
      setLoginError(t.loginError)
    }
  }

  const handleLoginAccountChange = (e) => setLoginAccount(e.target.value)
  const handleLoginPasswordChange = (e) => setLoginPassword(e.target.value)

  const handleRankingWeekChange = async (weekIndex) => {
    setRankingWeekIndex(weekIndex)
    setHostPage(1)
    setSearchResult(null)
    setSearchUserNo('')
    await loadRankingData(selectedAgency, weekIndex)
  }

  const handleRankingTabChange = (tab) => {
    setRankingTab(tab)
    setHostPage(1)
  }

  const searchHost = async () => {
    if (!searchUserNo || !selectedAgency) return
    try {
      const res = await fetch('/api/search-host', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName: selectedAgency, userNo: searchUserNo })
      })
      const data = await res.json()
      setSearchResult(data.hostHistory)
    } catch (error) {
      console.error('Search error:', error)
    }
  }

  const fetchAccounts = async () => {
    try {
      const res = await fetch('/api/accounts')
      const data = await res.json()
      setAccounts(data.accounts || [])
    } catch (error) {
      console.error('Failed to fetch accounts:', error)
    }
  }

  const handleAddAccount = () => {
    setEditingAccount(null)
    setAccountForm({ account: '', password: '', allowedCountries: [], allowedAgencies: [] })
    setAccountMessage('')
    setShowAccountModal(true)
  }

  const handleEditAccount = async (account) => {
    try {
      const res = await fetch(`/api/accounts/${account.id}`)
      const data = await res.json()
      setEditingAccount(data)
      setAccountForm({ account: data.account, password: data.password || '', allowedCountries: data.allowedCountries || [], allowedAgencies: data.allowedAgencies || [] })
      setAccountMessage('')
      setShowAccountModal(true)
    } catch (error) {
      console.error('Failed to fetch account:', error)
    }
  }

  const handleDeleteAccount = async (id) => {
    if (!window.confirm(t.confirmDelete)) return
    try {
      const res = await fetch(`/api/accounts/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        fetchAccounts()
        setAccountMessage(t.accountDeleted)
        setTimeout(() => setAccountMessage(''), 3000)
      }
    } catch (error) {
      console.error('Delete account error:', error)
    }
  }

  const handleSaveAccount = async () => {
    try {
      if (editingAccount) {
        const res = await fetch(`/api/accounts/${editingAccount.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(accountForm)
        })
        const data = await res.json()
        if (data.success) {
          fetchAccounts()
          setShowAccountModal(false)
          setAccountMessage(t.accountUpdated)
          setTimeout(() => setAccountMessage(''), 3000)
        }
      } else {
        const res = await fetch('/api/accounts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(accountForm)
        })
        const data = await res.json()
        if (data.success) {
          fetchAccounts()
          setShowAccountModal(false)
          setAccountMessage(t.accountAdded)
          setTimeout(() => setAccountMessage(''), 3000)
        }
      }
    } catch (error) {
      console.error('Save account error:', error)
    }
  }

  const toggleCountry = (country) => {
    setAccountForm(prev => ({
      ...prev,
      allowedCountries: prev.allowedCountries.includes(country)
        ? prev.allowedCountries.filter(c => c !== country)
        : [...prev.allowedCountries, country]
    }))
  }

  const toggleAgency = (agency) => {
    setAccountForm(prev => ({
      ...prev,
      allowedAgencies: prev.allowedAgencies.includes(agency)
        ? prev.allowedAgencies.filter(a => a !== agency)
        : [...prev.allowedAgencies, agency]
    }))
  }

  const filteredAgenciesForForm = () => {
    if (accountForm.allowedCountries.length === 0) {
      return agencies
    }
    return agencies.filter(a => {
      for (const country of accountForm.allowedCountries) {
        if (agenciesByCountry[country]?.includes(a)) return true
      }
      return false
    })
  }

  const formatMoney = (num) => num == null ? '0' : Math.floor(num).toLocaleString()

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
    }).catch(() => {
    })
  }

  const getAgencyLevel = (totalIncome) => {
    if (totalIncome >= 100000000) return 'S'
    if (totalIncome >= 50000000) return 'A'
    if (totalIncome >= 25000000) return 'B'
    if (totalIncome >= 10000000) return 'C'
    if (totalIncome >= 5500000) return 'D'
    if (totalIncome >= 2000000) return 'E'
    if (totalIncome >= 500000) return 'F'
    if (totalIncome >= 100000) return 'G'
    return 'No Level'
  }

  const getLevelColor = (level) => {
    const colors = {
      'S': '#eab308',
      'A': '#f97316',
      'B': '#f59e0b',
      'C': '#10b981',
      'D': '#06b6d4',
      'E': '#3b82f6',
      'F': '#8b5cf6',
      'G': '#667eea',
      'No Level': '#9ca3af'
    }
    return colors[level] || '#667eea'
  }

  const getHostLevel = (totalIncome) => {
    if (totalIncome >= 25000000) return 'S'
    if (totalIncome >= 15000000) return 'A'
    if (totalIncome >= 7500000) return 'B'
    if (totalIncome >= 2500000) return 'C'
    if (totalIncome >= 1000000) return 'D'
    if (totalIncome >= 500000) return 'E'
    if (totalIncome >= 100000) return 'F'
    if (totalIncome >= 50000) return 'G'
    return 'No Level'
  }

  const getHostLevelColor = (level) => {
    const colors = {
      'S': '#eab308',
      'A': '#f97316',
      'B': '#f59e0b',
      'C': '#10b981',
      'D': '#06b6d4',
      'E': '#3b82f6',
      'F': '#8b5cf6',
      'G': '#667eea',
      'No Level': '#9ca3af'
    }
    return colors[level] || '#667eea'
  }

  const currentStats = selectedWeek ? weeklyStats.find(s => s.weekName === selectedWeek) : null

  const chartData = weeklyStats.map(s => ({
    week: s.weekName,
    'Host Rewards': s.hostRewards / 1000000,
    'TOP Host Bonus': s.topHostBonus / 1000000,
    'Active Hosts': s.activeHosts,
    'New Hosts': s.newHosts,
    'Total Income': s.totalIncome / 1000000,
    'Msg Income': s.msgIncome / 1000000,
    'Room Gift': s.roomGiftIncome / 1000000,
    'Voice/Video': (s.voiceIncome + s.videoIncome) / 1000000,
    'Other Income': s.otherIncome / 1000000
  }))

  const visibleAgencies = currentUser?.isAdmin ? agencies : agencies.filter(a => {
    if (currentUser?.allowedAgencies?.length > 0) {
      return currentUser.allowedAgencies.includes(a)
    }
    if (currentUser?.allowedCountries?.length > 0) {
      for (const country of currentUser.allowedCountries) {
        if (agenciesByCountry[country]?.includes(a)) return true
      }
      return false
    }
    return false
  })

  return (
    <div className="app">
      {!loggedIn ? (
        <div className="login-section" style={{ maxWidth: '400px', margin: '100px auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>{t.loginTitle}</h2>
          <div style={{ background: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.account}</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type="text" className="guild-search-input" value={loginAccount} onChange={handleLoginAccountChange} style={{ flex: 1 }} />
                <button onClick={() => copyToClipboard(loginAccount)} style={{ padding: '6px 12px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>Copy</button>
              </div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.password}</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type={showPassword ? 'text' : 'password'} className="guild-search-input" value={loginPassword} onChange={handleLoginPasswordChange} style={{ flex: 1 }} onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
                <button onClick={() => setShowPassword(!showPassword)} style={{ padding: '6px 12px', background: '#888', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>{showPassword ? 'Hide' : 'Show'}</button>
                <button onClick={() => copyToClipboard(loginPassword)} style={{ padding: '6px 12px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>Copy</button>
              </div>
            </div>
            {loginError && <p style={{ color: '#ef4444', marginBottom: '16px', fontSize: '14px' }}>{loginError}</p>}
            <button className="search-btn" style={{ width: '100%' }} onClick={handleLogin}>{t.login}</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <h1>{t.title}</h1>
                {selectedAgency && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(255,255,255,0.15)', borderRadius: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: weeklyStats.length > 0 ? '#10b981' : '#ef4444' }}></div>
                    <span style={{ fontSize: '12px', color: weeklyStats.length > 0 ? '#10b981' : '#ef4444' }}>
                      {weeklyStats.length > 0 ? t.dataReady : t.dataLoading}
                    </span>
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer' }}>
                  {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
                </select>
                <button onClick={() => { setLoggedIn(false); setCurrentUser(null); setSelectedAgency(null); setAutoSelectedAgency(false); setWeeklyStats([]); setHostRanking([]); setSearchResult(null); localStorage.removeItem('bd_session'); }} style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.5)', borderRadius: '8px', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}>Sign Out</button>
              </div>
            </div>
          </div>

          {!selectedAgency && !autoSelectedAgency ? (
            <div>
              {currentUser?.isAdmin && (
              <div className="upload-section">
                <h2>{t.uploadData}</h2>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div className={`upload-area ${dragover ? 'dragover' : ''}`} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}>
                      <p>{t.uploadHint}</p>
                      <p className="upload-hint">{t.uploadFormat}</p>
                    </div>
                    <input type="file" ref={fileInputRef} accept=".xlsx" multiple style={{ display: 'none' }} onChange={handleFileUpload} />
                  </div>
                  <div style={{ flex: 0.4 }}>
                    <h3 style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>{t.agencyInfo}</h3>
                    <div className="upload-area" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => agencyInfoInputRef.current?.click()}>
                      <p style={{ fontSize: '13px' }}>{t.agencyInfoHint}</p>
                      {agencyInfoUploaded && <span style={{ color: '#10b981', fontSize: '12px' }}>✓</span>}
                    </div>
                    <input type="file" ref={agencyInfoInputRef} accept=".xlsx" style={{ display: 'none' }} onChange={handleAgencyInfoUpload} />
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="uploaded-files">
                    <h3>{t.uploadedFiles}</h3>
                    <div className="file-list">
                      {uploadedFiles.map((file, i) => (
                        <div key={i} className="file-item">
                          <span>{file}</span>
                          <button className="file-remove-btn" onClick={(e) => { e.stopPropagation(); removeFile(file); }}>{t.remove}</button>
                        </div>
                      ))}
                    </div>
                    <button className="clear-all-btn" onClick={clearAllData}>{t.clearAll}</button>
                  </div>
                )}
              </div>
              )}

              {currentUser?.isAdmin && (
                <div className="login-section" style={{ marginTop: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2>{t.accountManagement}</h2>
                    <button className="search-btn" onClick={handleAddAccount}>{t.addAccount}</button>
                  </div>
                  {accountMessage && <p style={{ color: '#10b981', marginBottom: '12px', fontSize: '14px' }}>{accountMessage}</p>}
                  <input
                    type="text"
                    className="guild-search-input"
                    placeholder="Search account..."
                    value={accountSearch}
                    onChange={(e) => { setAccountSearch(e.target.value); setAccountPage(1); }}
                    style={{ marginBottom: '12px' }}
                  />
                  <div className="table-container">
                    <table>
                      <thead>
                        <tr>
                          <th>{t.account}</th>
                          <th>{t.password}</th>
                          <th>{t.allowedCountries}</th>
                          <th>{t.allowedAgencies}</th>
                          <th style={{ width: '150px' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(() => {
                          const filtered = accounts.filter(acc => !accountSearch || acc.account.toLowerCase().includes(accountSearch.toLowerCase()))
                          const perPage = 10
                          const totalPages = Math.ceil(filtered.length / perPage)
                          const start = (accountPage - 1) * perPage
                          const end = start + perPage
                          const pageAccounts = filtered.slice(start, end)
                          return pageAccounts.map(acc => (
                            <tr key={acc.id}>
                              <td>{acc.account} {acc.isAdmin && <span style={{ color: '#667eea', fontSize: '12px' }}>(Admin)</span>}</td>
                              <td>
                                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                  <span style={{ fontFamily: 'monospace' }}>{acc.password || '-'}</span>
                                  <button onClick={() => copyToClipboard(acc.password)} style={{ padding: '2px 6px', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '11px' }}>Copy</button>
                                </div>
                              </td>
                              <td>{acc.allowedCountries?.length > 0 ? acc.allowedCountries.join(', ') : 'All'}</td>
                              <td>{acc.allowedAgencies?.length > 0 ? `${acc.allowedAgencies.length} agencies` : 'All'}</td>
                              <td>
                                <button className="search-btn" style={{ padding: '6px 12px', marginRight: '4px' }} onClick={() => handleEditAccount(acc)}>{t.editAccount}</button>
                                {!acc.isAdmin && <button className="file-remove-btn" onClick={() => handleDeleteAccount(acc.id)}>{t.deleteAccount}</button>}
                              </td>
                            </tr>
                          ))
                        })()}
                      </tbody>
                    </table>
                  </div>
                  {(() => {
                    const filtered = accounts.filter(acc => !accountSearch || acc.account.toLowerCase().includes(accountSearch.toLowerCase()))
                    const totalPages = Math.ceil(filtered.length / 10)
                    if (totalPages <= 1) return null
                    return (
                      <div className="pagination">
                        <button disabled={accountPage === 1} onClick={() => setAccountPage(1)}>&laquo;</button>
                        <button disabled={accountPage === 1} onClick={() => setAccountPage(p => Math.max(1, p - 1))}>&lt;</button>
                        <span>{t.page} {accountPage} {t.of} {totalPages}</span>
                        <button disabled={accountPage === totalPages} onClick={() => setAccountPage(p => Math.min(totalPages, p + 1))}>&gt;</button>
                        <button disabled={accountPage === totalPages} onClick={() => setAccountPage(totalPages)}>&raquo;</button>
                      </div>
                    )
                  })()}
                </div>
              )}

              {visibleAgencies.length > 0 && (
                <div className="login-section">
                  <h2>{t.selectAgency}</h2>
                  {!currentUser?.isAdmin && currentUser?.allowedCountries?.length > 0 && (
                    <select className="guild-search-input" value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} style={{ marginBottom: '12px' }}>
                      <option value="">{t.allCountries}</option>
                      {currentUser.allowedCountries.map(c => <option key={c} value={c}>{c} ({agenciesByCountry[c]?.length || 0})</option>)}
                    </select>
                  )}
                  <input type="text" className="guild-search-input" placeholder={t.searchPlaceholder} value={agencySearch} onChange={async (e) => {
                    setAgencySearch(e.target.value)
                    setUsernoLookup(null)
                    const val = e.target.value
                    if (val && /^\d+$/.test(val)) {
                      try {
                        const res = await fetch('/api/agency-by-userno', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ userno: val })
                        })
                        const data = await res.json()
                        setUsernoLookup(data.agencyName ? { userno: val, agencyName: data.agencyName } : null)
                      } catch (err) {
                        console.error('userno lookup error:', err)
                      }
                    }
                  }} onKeyDown={async (e) => {
                    if (e.key === 'Enter' && agencySearch && /^\d+$/.test(agencySearch) && usernoLookup?.agencyName) {
                      selectAgency(usernoLookup.agencyName)
                    }
                  }} />
                  {usernoLookup && (
                    <div style={{ marginTop: '8px', padding: '8px 12px', background: '#f0f2ff', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span><strong>userno {usernoLookup.userno}:</strong> {usernoLookup.agencyName}</span>
                      <button className="guild-btn" style={{ padding: '4px 12px', fontSize: '12px' }} onClick={() => selectAgency(usernoLookup.agencyName)}>{t.goTo}</button>
                    </div>
                  )}
                  <div className="guild-select">
                    {countryFilter ? (
                      (() => {
                        const agencies = visibleAgencies
                        const perPage = 20
                        const currentPage = agencyPage[countryFilter] || 1
                        const totalPages = Math.ceil(agencies.length / perPage)
                        const start = (currentPage - 1) * perPage
                        const end = start + perPage
                        const pageAgencies = agencies.slice(start, end)
                        return (
                          <>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                              {pageAgencies.map(agency => (
                                <button key={agency} className="guild-btn" onClick={() => selectAgency(agency)}>{agency}</button>
                              ))}
                            </div>
                            {totalPages > 1 && (
                              <div className="pagination" style={{ marginTop: '12px' }}>
                                <button disabled={currentPage === 1} onClick={() => setAgencyPage(p => ({ ...p, [countryFilter]: 1 }))}>&laquo;</button>
                                <button disabled={currentPage === 1} onClick={() => setAgencyPage(p => ({ ...p, [countryFilter]: Math.max(1, currentPage - 1) }))}>&lt;</button>
                                <span>{t.page} {currentPage} {t.of} {totalPages}</span>
                                <button disabled={currentPage === totalPages} onClick={() => setAgencyPage(p => ({ ...p, [countryFilter]: Math.min(totalPages, currentPage + 1) }))}>&gt;</button>
                                <button disabled={currentPage === totalPages} onClick={() => setAgencyPage(p => ({ ...p, [countryFilter]: totalPages }))}>&raquo;</button>
                              </div>
                            )}
                          </>
                        )
                      })()
                    ) : (
                      (currentUser?.isAdmin ? Object.keys(agenciesByCountry) : currentUser?.allowedCountries || []).map(country => {
                        const allAgencies = (currentUser?.isAdmin ? agenciesByCountry[country] || [] : (agenciesByCountry[country] || []).filter(a => visibleAgencies.includes(a))).filter(a => !agencySearch || a.toLowerCase().includes(agencySearch.toLowerCase()))
                        const perPage = 20
                        const currentPage = agencyPage[country] || 1
                        const totalPages = Math.ceil(allAgencies.length / perPage)
                        const start = (currentPage - 1) * perPage
                        const end = start + perPage
                        const pageAgencies = allAgencies.slice(start, end)
                        return (
                          <div key={country} style={{ width: '100%', marginBottom: '12px' }}>
                            <div style={{ fontSize: '12px', color: '#667eea', fontWeight: '600', marginBottom: '6px' }}>{country} ({allAgencies.length})</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                              {pageAgencies.map(agency => (
                                <button key={agency} className="guild-btn" onClick={() => selectAgency(agency)}>{agency}</button>
                              ))}
                            </div>
                            {totalPages > 1 && (
                              <div className="pagination" style={{ marginTop: '8px' }}>
                                <button disabled={currentPage === 1} onClick={() => setAgencyPage(p => ({ ...p, [country]: 1 }))}>&laquo;</button>
                                <button disabled={currentPage === 1} onClick={() => setAgencyPage(p => ({ ...p, [country]: Math.max(1, currentPage - 1) }))}>&lt;</button>
                                <span>{t.page} {currentPage} {t.of} {totalPages}</span>
                                <button disabled={currentPage === totalPages} onClick={() => setAgencyPage(p => ({ ...p, [country]: Math.min(totalPages, currentPage + 1) }))}>&gt;</button>
                                <button disabled={currentPage === totalPages} onClick={() => setAgencyPage(p => ({ ...p, [country]: totalPages }))}>&raquo;</button>
                              </div>
                            )}
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="dashboard">
              {!autoSelectedAgency && <button className="back-btn" onClick={() => { setSelectedAgency(null); setWeeklyStats([]); setHostRanking([]); setSearchResult(null); }}>{t.backToSelection}</button>}

              <div className="overview-section">
                <h2>{t.dataOverview} - {selectedAgency} {agencyInfo.agencyOwnerUNO && <span style={{ cursor: 'pointer', color: '#667eea', textDecoration: 'underline' }} onClick={() => copyToClipboard(agencyInfo.agencyOwnerUNO)}>({agencyInfo.agencyOwnerUNO})</span>}</h2>

                {agencyInfo.country && (
                  <div style={{ display: 'flex', gap: '24px', marginBottom: '16px', padding: '12px', background: '#f8f9ff', borderRadius: '8px', fontSize: '13px' }}>
                    <span><strong>Country:</strong> {agencyInfo.country}</span>
                    <span><strong>Owner WhatsApp:</strong> <span style={{ cursor: 'pointer', color: '#667eea', textDecoration: 'underline' }} onClick={() => copyToClipboard(agencyInfo.ownerWhatsapp)}>{agencyInfo.ownerWhatsapp}</span></span>
                    <span><strong>Host Invitation Code:</strong> <span style={{ cursor: 'pointer', color: '#667eea', textDecoration: 'underline' }} onClick={() => copyToClipboard(agencyInfo.hostInvitationCode)}>{agencyInfo.hostInvitationCode}</span></span>
                  </div>
                )}

                {currentStats && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', padding: '12px', background: '#f8f9ff', borderRadius: '8px' }}>
                    <span style={{ fontSize: '14px', color: '#666' }}>{t.agencyLevel}:</span>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      background: getLevelColor(getAgencyLevel(currentStats.totalIncome)),
                      color: 'white',
                      fontSize: getAgencyLevel(currentStats.totalIncome) === 'No Level' ? '11px' : '24px',
                      fontWeight: 'bold'
                    }}>
                      {getAgencyLevel(currentStats.totalIncome)}
                    </span>
                    <span style={{ fontSize: '13px', color: '#888' }}>({formatMoney(currentStats.totalIncome)})</span>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: weeklyStats.length > 0 ? '#10b981' : '#ef4444' }}></div>
                    <span style={{ fontSize: '13px', color: weeklyStats.length > 0 ? '#10b981' : '#ef4444' }}>
                      {weeklyStats.length > 0 ? t.dataReady : t.dataLoading}
                    </span>
                  </div>
                </div>

                {weekMeta.length > 0 && (
                  <div className="week-tabs">
                    {weekMeta.map(week => (
                      <button key={week.weekName} className={`week-tab ${selectedWeek === week.weekName ? 'active' : ''}`} onClick={() => setSelectedWeek(week.weekName)}>{week.weekName}</button>
                    ))}
                  </div>
                )}

                {currentStats && (
                  <div className="stats-grid">
                    <div className="stat-card"><div className="label">{t.totalIncome}</div><div className="value income">{formatMoney(currentStats.totalIncome)}</div></div>
                    <div className="stat-card"><div className="label">{t.hostRewards}</div><div className="value rewards">{formatMoney(currentStats.hostRewards)}</div></div>
                    <div className="stat-card"><div className="label">{t.topHostBonus}</div><div className="value bonus">{formatMoney(currentStats.topHostBonus)}</div></div>
                    <div className="stat-card"><div className="label">{t.activeHosts}</div><div className="value hosts">{currentStats.activeHosts}</div></div>
                    <div className="stat-card"><div className="label">{t.newHostsLabel}</div><div className="value new">{currentStats.newHosts}</div></div>
                  </div>
                )}

                {currentStats && (
                  <div className="stats-grid" style={{marginTop: '8px'}}>
                    <div className="stat-card"><div className="label">{t.roomGiftIncome}</div><div className="value room">{formatMoney(currentStats.roomGiftIncome)}</div></div>
                    <div className="stat-card"><div className="label">{t.msgIncome}</div><div className="value msg">{formatMoney(currentStats.msgIncome)}</div></div>
                    <div className="stat-card"><div className="label">{t.voiceIncome}</div><div className="value voice">{formatMoney(currentStats.voiceIncome)}</div></div>
                    <div className="stat-card"><div className="label">{t.videoIncome}</div><div className="value video">{formatMoney(currentStats.videoIncome)}</div></div>
                    <div className="stat-card"><div className="label">{t.otherIncome}</div><div className="value other">{formatMoney(currentStats.otherIncome)}</div></div>
                  </div>
                )}

                {weeklyStats.length > 1 && (
                  <div>
                    <div className="chart-section">
                      <h3>{t.hostTrend}</h3>
                      <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip formatter={(value) => value.toLocaleString()} />
                          <Legend />
                          <Line type="monotone" dataKey="Active Hosts" stroke="#667eea" strokeWidth={2} />
                          <Line type="monotone" dataKey="New Hosts" stroke="#f59e0b" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="chart-section">
                      <h3>{t.incomeTrend}</h3>
                      <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip formatter={(value) => value.toLocaleString()} />
                          <Legend />
                          <Line type="monotone" dataKey="Total Income" stroke="#f59e0b" strokeWidth={2} />
                          <Line type="monotone" dataKey="Msg Income" stroke="#10b981" strokeWidth={2} />
                          <Line type="monotone" dataKey="Room Gift" stroke="#ef4444" strokeWidth={2} />
                          <Line type="monotone" dataKey="Voice/Video" stroke="#8b5cf6" strokeWidth={2} />
                          <Line type="monotone" dataKey="Other Income" stroke="#06b6d4" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </div>

              <div className="ranking-section">
                <h2>{t.hostRanking}</h2>
                <div className="search-box">
                  <input type="text" className="search-input" placeholder={t.searchPlaceholder2} value={searchUserNo} onChange={(e) => setSearchUserNo(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && searchHost()} />
                  <button className="search-btn" onClick={searchHost}>{t.search}</button>
                  {searchResult && <button className="clear-search-btn" onClick={() => { setSearchResult(null); setSearchUserNo(''); }}>{t.clear}</button>}
                </div>

                {!searchResult && (
                  <div>
                    <div className="ranking-week-tabs">
                      {weekMeta.map((week, i) => (
                        <button key={week.weekName} className={`ranking-week-tab ${rankingWeekIndex === i ? 'active' : ''}`} onClick={() => handleRankingWeekChange(i)}>{week.weekName}</button>
                      ))}
                    </div>

                    <div className="ranking-tabs">
                      <button className={`ranking-tab ${rankingTab === 'all' ? 'active' : ''}`} onClick={() => handleRankingTabChange('all')}>{t.allHosts} ({hostRanking.length})</button>
                      <button className={`ranking-tab ${rankingTab === 'new' ? 'active' : ''}`} onClick={() => handleRankingTabChange('new')}>{t.newHostsLabel} ({newHosts.length})</button>
                      <button className={`ranking-tab ${rankingTab === 'top' ? 'active' : ''}`} onClick={() => handleRankingTabChange('top')}>{t.topHostsLabel} ({topHosts.length})</button>
                    </div>

                    <div className="table-container">
                      <table>
                        <thead>
                          <tr>
                            <th>{t.name}</th>
                            <th>{t.hostLevel}</th>
                            <th>{t.userno}</th>
                            <th>{t.certification}</th>
                            <th>{t.region}</th>
                            <th>{t.bindTime}</th>
                            <th>{t.totalIncome2}</th>
                            <th>{t.msgIncome2}</th>
                            <th>{t.roomIncome}</th>
                            <th>{t.callIncome}</th>
                            <th>{t.otherIncome2}</th>
                            <th>{t.activeTime}</th>
                            <th>{t.hostRewards}</th>
                            <th>{t.topHostBonus}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(() => {
                            const list = rankingTab === 'all' ? hostRanking : rankingTab === 'new' ? newHosts : topHosts
                            const totalPages = Math.ceil(list.length / hostsPerPage)
                            const start = (hostPage - 1) * hostsPerPage
                            const end = start + hostsPerPage
                            const pageData = list.slice(start, end)
                            return pageData.map((host, i) => (
                              <tr key={i}>
                                <td>{host.userName}</td>
                                <td>
                                  <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '4px',
                                    background: getHostLevelColor(getHostLevel(host.totalIncome)),
                                    color: 'white',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                  }}>
                                    {getHostLevel(host.totalIncome)}
                                  </span>
                                </td>
                                <td style={{ cursor: 'pointer', color: '#667eea', textDecoration: 'underline' }} onClick={() => copyToClipboard(host.userNo)}>{host.userNo}</td>
                                <td>{host.certification}</td>
                                <td>{host.region}</td>
                                <td>{host.bindTime}</td>
                                <td>{formatMoney(host.totalIncome)}</td>
                                <td>{formatMoney(host.msgIncome)}</td>
                                <td>{formatMoney(host.roomIncome)}</td>
                                <td>{formatMoney(host.callIncome)}</td>
                                <td>{formatMoney(host.otherIncome)}</td>
                                <td>{host.activeTime}</td>
                                <td>{formatMoney(host.hostRewards)}</td>
                                <td>{formatMoney(host.topHostBonus)}</td>
                              </tr>
                            ))
                          })()}
                        </tbody>
                      </table>
                      {(() => {
                        const list = rankingTab === 'all' ? hostRanking : rankingTab === 'new' ? newHosts : topHosts
                        const totalPages = Math.ceil(list.length / hostsPerPage)
                        if (totalPages <= 1) return null
                        return (
                          <div className="pagination">
                            <button disabled={hostPage === 1} onClick={() => setHostPage(p => Math.max(1, p - 1))}>&lt;</button>
                            <span>Page {hostPage} of {totalPages}</span>
                            <button disabled={hostPage === totalPages} onClick={() => setHostPage(p => Math.min(totalPages, p + 1))}>&gt;</button>
                          </div>
                        )
                      })()}
                    </div>
                  </div>
                )}

                {searchResult && searchResult.length > 0 && (
                  <div className="host-history">
                    <h4>{searchResult[0].userName} - {t.weeklyData}</h4>
                    <div className="table-container">
                      <table>
                        <thead>
                          <tr>
                            <th>{t.week}</th>
                            <th>{t.totalIncome2}</th>
                            <th>{t.msgIncome2}</th>
                            <th>{t.roomIncome}</th>
                            <th>{t.callIncome}</th>
                            <th>{t.otherIncome2}</th>
                            <th>{t.activeTime}</th>
                            <th>{t.hostRewards}</th>
                            <th>{t.topHostBonus}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {searchResult.map((week, i) => (
                            <tr key={i}>
                              <td>{week.weekName}</td>
                              <td>{formatMoney(week.totalIncome)}</td>
                              <td>{formatMoney(week.msgIncome)}</td>
                              <td>{formatMoney(week.roomIncome)}</td>
                              <td>{formatMoney(week.callIncome)}</td>
                              <td>{formatMoney(week.otherIncome)}</td>
                              <td>{week.activeTime}</td>
                              <td>{formatMoney(week.hostRewards)}</td>
                              <td>{formatMoney(week.topHostBonus)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {searchResult && searchResult.length === 0 && (
                  <p className="no-data">{t.hostNotFound}</p>
                )}
              </div>
            </div>
          )}

          {showAccountModal && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
              <div style={{ background: 'white', borderRadius: '12px', padding: '24px', width: '600px', maxHeight: '80vh', overflow: 'auto' }}>
                <h2 style={{ marginBottom: '20px' }}>{editingAccount ? t.editAccount : t.addAccount}</h2>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.account}</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input type="text" className="guild-search-input" value={accountForm.account} onChange={(e) => setAccountForm(prev => ({ ...prev, account: e.target.value }))} style={{ flex: 1 }} disabled={!!editingAccount} />
                    <button onClick={() => copyToClipboard(accountForm.account)} style={{ padding: '6px 12px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>Copy</button>
                  </div>
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.password} {editingAccount ? '(当前密码)' : ''}</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input type={showPassword ? 'text' : 'password'} className="guild-search-input" value={accountForm.password} onChange={(e) => setAccountForm(prev => ({ ...prev, password: e.target.value }))} style={{ flex: 1 }} placeholder={editingAccount ? '' : 'Enter password'} />
                    <button onClick={() => setShowPassword(!showPassword)} style={{ padding: '6px 12px', background: '#888', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>{showPassword ? 'Hide' : 'Show'}</button>
                    <button onClick={() => copyToClipboard(accountForm.password)} style={{ padding: '6px 12px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>Copy</button>
                  </div>
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.allowedCountries}</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxHeight: '150px', overflow: 'auto' }}>
                    {countries.map(c => (
                      <button key={c} type="button" className={`guild-btn ${accountForm.allowedCountries.includes(c) ? 'active' : ''}`} onClick={() => toggleCountry(c)} style={{ fontSize: '12px', padding: '6px 12px' }}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#666' }}>{t.allowedAgencies}</label>
                  {filteredAgenciesForForm().length > 0 ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxHeight: '150px', overflow: 'auto' }}>
                      {filteredAgenciesForForm().map(a => (
                        <button key={a} type="button" className={`guild-btn ${accountForm.allowedAgencies.includes(a) ? 'active' : ''}`} onClick={() => toggleAgency(a)} style={{ fontSize: '12px', padding: '6px 12px' }}>
                          {a}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: '#888', fontSize: '13px' }}>{t.noAgencies}</p>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                  <button className="back-btn" onClick={() => setShowAccountModal(false)} style={{ background: '#e0e0e0' }}>Cancel</button>
                  <button className="search-btn" onClick={handleSaveAccount}>{editingAccount ? t.editAccount : t.addAccount}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App