import express from 'express';
import cors from 'cors';
import multer from 'multer';
import xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Serve mobile static files
app.use('/mobile', express.static(path.join(__dirname, '../dist/mobile')));

// Redirect /mobile to /mobile/
app.get('/mobile', (req, res) => {
  res.redirect('/mobile/');
});

// Serve main dist for root
app.use(express.static(path.join(__dirname, '../dist')));

const upload = multer({ dest: path.join(__dirname, 'uploads') });

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Store all week data in memory (keyed by weekName)
let weekDataCache = {};
const weekDataFile = path.join(__dirname, 'week_data_cache.json');

// Load week data cache from file
function loadWeekDataCache() {
  try {
    if (fs.existsSync(weekDataFile)) {
      weekDataCache = JSON.parse(fs.readFileSync(weekDataFile, 'utf8'));
      console.log(`Loaded week data cache with ${Object.keys(weekDataCache).length} weeks`);
    }
  } catch (error) {
    console.error('Failed to load week data cache:', error);
  }
}

// Save week data cache to file
function saveWeekDataCache() {
  try {
    fs.writeFileSync(weekDataFile, JSON.stringify(weekDataCache));
  } catch (error) {
    console.error('Failed to save week data cache:', error);
  }
}

// Load on startup
loadWeekDataCache();

// Store agency info data
let agencyInfoCache = null;
const agencyInfoFile = path.join(__dirname, 'agency_info_cache.json');

// Account management
const accountsFile = path.join(__dirname, 'accounts.json');

function loadAccounts() {
  try {
    if (fs.existsSync(accountsFile)) {
      return JSON.parse(fs.readFileSync(accountsFile, 'utf8'));
    }
  } catch (error) {
    console.error('Failed to load accounts:', error);
  }
  return [{ id: '1', account: 'admin', password: 'admin123!', isAdmin: true, allowedCountries: [], allowedAgencies: [] }];
}

function saveAccounts(accounts) {
  try {
    fs.writeFileSync(accountsFile, JSON.stringify(accounts, null, 2));
  } catch (error) {
    console.error('Failed to save accounts:', error);
  }
}

let accounts = loadAccounts();

// Load agency info from file on startup
function loadAgencyInfoCache() {
  try {
    if (fs.existsSync(agencyInfoFile)) {
      const data = JSON.parse(fs.readFileSync(agencyInfoFile, 'utf8'));
      agencyInfoCache = data;
      console.log('Agency info cache loaded, rows:', agencyInfoCache?.length || 0);
    }
  } catch (error) {
    console.error('Failed to load agency info cache:', error);
  }
}

// Save agency info to file
function saveAgencyInfoCache() {
  try {
    fs.writeFileSync(agencyInfoFile, JSON.stringify(agencyInfoCache));
  } catch (error) {
    console.error('Failed to save agency info cache:', error);
  }
}

// Load on startup
loadAgencyInfoCache();

// Account management APIs
app.get('/api/accounts', (req, res) => {
  try {
    const safeAccounts = accounts.map(a => ({
      id: a.id,
      account: a.account,
      password: a.password,
      isAdmin: a.isAdmin,
      allowedCountries: a.allowedCountries || [],
      allowedAgencies: a.allowedAgencies || []
    }));
    res.json({ accounts: safeAccounts });
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/accounts/:id', (req, res) => {
  try {
    const account = accounts.find(a => a.id === req.params.id);
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    res.json({
      id: account.id,
      account: account.account,
      password: account.password,
      isAdmin: account.isAdmin,
      allowedCountries: account.allowedCountries || [],
      allowedAgencies: account.allowedAgencies || []
    });
  } catch (error) {
    console.error('Get account error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/accounts', (req, res) => {
  try {
    const { account, password, allowedCountries, allowedAgencies } = req.body;

    if (!account || !password) {
      return res.status(400).json({ error: 'Account and password are required' });
    }

    const newAccount = {
      id: Date.now().toString(),
      account,
      password,
      isAdmin: false,
      allowedCountries: allowedCountries || [],
      allowedAgencies: allowedAgencies || []
    };

    accounts.push(newAccount);
    saveAccounts(accounts);

    res.json({ success: true, account: { id: newAccount.id, account: newAccount.account, isAdmin: newAccount.isAdmin, allowedCountries: newAccount.allowedCountries, allowedAgencies: newAccount.allowedAgencies } });
  } catch (error) {
    console.error('Create account error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/accounts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { password, allowedCountries, allowedAgencies } = req.body;

    const accountIndex = accounts.findIndex(a => a.id === id);
    if (accountIndex === -1) {
      return res.status(404).json({ error: 'Account not found' });
    }

    if (password) {
      accounts[accountIndex].password = password;
    }
    if (allowedCountries !== undefined) {
      accounts[accountIndex].allowedCountries = allowedCountries;
    }
    if (allowedAgencies !== undefined) {
      accounts[accountIndex].allowedAgencies = allowedAgencies;
    }

    saveAccounts(accounts);

    res.json({ success: true });
  } catch (error) {
    console.error('Update account error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/accounts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const account = accounts.find(a => a.id === id);
    if (account && account.isAdmin) {
      return res.status(400).json({ error: 'Cannot delete admin account' });
    }

    accounts = accounts.filter(a => a.id !== id);
    saveAccounts(accounts);

    res.json({ success: true });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Validate account and get permissions
app.post('/api/validate-account', (req, res) => {
  try {
    const { account, password } = req.body;
    const validAccount = accounts.find(a => a.account === account && a.password === password);

    if (validAccount) {
      res.json({
        success: true,
        account: {
          id: validAccount.id,
          account: validAccount.account,
          isAdmin: validAccount.isAdmin,
          allowedCountries: validAccount.allowedCountries || [],
          allowedAgencies: validAccount.allowedAgencies || []
        }
      });
    } else {
      res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Validate account error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all unique guilds from uploaded data
function extractGuilds(data) {
  const guilds = new Set();
  data.forEach(weekData => {
    weekData.forEach(row => {
      if (row.agencyName) {
        guilds.add(row.agencyName.trim());
      }
    });
  });
  return Array.from(guilds).sort();
}

// Parse week name to get date range (e.g., "12.29-1.4" → start: 2025-12-29, end: 2026-01-04)
function parseWeekRange(weekName) {
  const parts = weekName.split('-');
  const startParts = parts[0].split('.');
  const endParts = parts[1].split('.');

  const startMonth = parseInt(startParts[0]);
  const startDay = parseInt(startParts[1]);
  const endMonth = parseInt(endParts[0]);
  const endDay = parseInt(endParts[1]);

  const startYear = startMonth === 12 ? 2025 : 2026;
  const endYear = endMonth === 12 ? 2025 : 2026;

  return {
    startDate: new Date(startYear, startMonth - 1, startDay),
    endDate: new Date(endYear, endMonth - 1, endDay)
  };
}

// Parse bindTime to Date, bindTime format: 20251114 (YYYYMMDD number)
function parseBindTime(bindTime) {
  if (!bindTime) return null;
  const str = String(bindTime);
  if (str.length === 8) {
    return new Date(parseInt(str.substring(0, 4)), parseInt(str.substring(4, 6)) - 1, parseInt(str.substring(6, 8)));
  }
  return null;
}

// Calculate overview stats for a guild in a specific week
function calcWeekStats(weekData, guildName, weekName) {
  const guildData = weekData.filter(row => row.agencyName && row.agencyName.trim() === guildName);

  let hostRewards = 0;
  let topHostBonus = 0;
  let activeHosts = 0;
  let newHosts = 0;
  let totalIncome = 0;
  let msgIncome = 0;
  let roomGiftIncome = 0;
  let voiceIncome = 0;
  let videoIncome = 0;
  let otherIncome = 0;

  const { startDate, endDate } = parseWeekRange(weekName);

  guildData.forEach(row => {
    const total = row.totalAmount || 0;

    hostRewards += row['Host Rewards'] || 0;
    topHostBonus += row['TOP Host Bonus'] || 0;

    if (total > 0) activeHosts++;

    const bindDate = parseBindTime(row.bindTime);
    if (bindDate && bindDate >= startDate && bindDate <= endDate) newHosts++;

    const msg = (row.msgAmount || 0) + (row.burnMsgAmount || 0);
    const voice = row.voiceAmount || 0;
    const video = (row.videoAmount || 0) + (row.videoMatchAmount || 0);
    const roomGift = row.roomGiftAmount || 0;

    totalIncome += total;
    msgIncome += msg;
    roomGiftIncome += roomGift;
    voiceIncome += voice;
    videoIncome += video;
    otherIncome += total - msg - voice - video - roomGift;
  });

  return {
    hostRewards,
    topHostBonus,
    activeHosts,
    newHosts,
    totalIncome,
    msgIncome,
    roomGiftIncome,
    voiceIncome,
    videoIncome,
    otherIncome
  };
}

// Parse Excel file
function parseExcel(filePath) {
  const workbook = xlsx.readFile(filePath);
  const sheets = {};

  workbook.SheetNames.forEach(sheetName => {
    const worksheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(worksheet);
    sheets[sheetName] = data;
  });

  return sheets;
}

// Upload and parse multiple Excel files
app.post('/api/upload', upload.array('files', 20), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const allGuilds = new Set();

    req.files.forEach(file => {
      const filePath = file.path;
      const sheets = parseExcel(filePath);

      for (const [weekName, data] of Object.entries(sheets)) {
        if (!weekDataCache[weekName]) {
          weekDataCache[weekName] = { weekName, data, fileName: file.originalname };
        }

        data.forEach(row => {
          if (row.agencyName) {
            allGuilds.add(row.agencyName.trim());
          }
        });
      }
    });

    // Build weekMeta from cache keys, sorted
    const weekMeta = Object.keys(weekDataCache)
      .sort((a, b) => {
        const parseWeekStart = (name) => {
          const parts = name.split('-')[0].split('.');
          const month = parseInt(parts[0]);
          const day = parseInt(parts[1]);
          const year = month === 12 ? 2025 : 2026;
          return new Date(year, month - 1, day);
        };
        return parseWeekStart(a) - parseWeekStart(b);
      })
      .map(key => ({ weekName: key, fileName: weekDataCache[key].fileName }));

    const guilds = Array.from(allGuilds).sort();

    // Persist to file
    saveWeekDataCache();

    res.json({ guilds, weekMeta, fileNames: req.files.map(f => f.originalname) });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get week metadata (week names only)
app.get('/api/weeks', (req, res) => {
  const weekMeta = Object.keys(weekDataCache)
    .sort((a, b) => {
      const parseWeekStart = (name) => {
        const parts = name.split('-')[0].split('.');
        const month = parseInt(parts[0]);
        const day = parseInt(parts[1]);
        const year = month === 12 ? 2025 : 2026;
        return new Date(year, month - 1, day);
      };
      return parseWeekStart(a) - parseWeekStart(b);
    })
    .map(key => ({ weekName: key }));

  res.json({ weekMeta });
});

// Alias for week-meta
app.get('/api/week-meta', (req, res) => {
  const weekMeta = Object.keys(weekDataCache)
    .sort((a, b) => {
      const parseWeekStart = (name) => {
        const parts = name.split('-')[0].split('.');
        const month = parseInt(parts[0]);
        const day = parseInt(parts[1]);
        const year = month === 12 ? 2025 : 2026;
        return new Date(year, month - 1, day);
      };
      return parseWeekStart(a) - parseWeekStart(b);
    })
    .map(key => ({ weekName: key }));

  res.json({ weekMeta });
});

// Get guild data - now reads from cache
app.post('/api/guild-data', (req, res) => {
  try {
    const { agencyName, weekIndex } = req.body;

    const weekNames = Object.keys(weekDataCache).sort((a, b) => {
      const parseWeekStart = (name) => {
        const parts = name.split('-')[0].split('.');
        const month = parseInt(parts[0]);
        const day = parseInt(parts[1]);
        const year = month === 12 ? 2025 : 2026;
        return new Date(year, month - 1, day);
      };
      return parseWeekStart(a) - parseWeekStart(b);
    });

    // Calculate stats for each week from cache
    const weeklyStats = weekNames.map(name => {
      const stats = calcWeekStats(weekDataCache[name].data, agencyName, name);
      return { weekName: name, ...stats };
    });

    // Get hosts for specified week
    const targetIndex = weekIndex !== undefined ? weekIndex : weekNames.length - 1;
    const targetWeekName = weekNames[targetIndex];
    const previousWeekName = weekNames[targetIndex - 1];

    if (!targetWeekName) {
      return res.json({ weeklyStats, hostRanking: [], newHosts: [] });
    }

    const targetData = weekDataCache[targetWeekName].data;
    const guildHosts = targetData.filter(
      row => row.agencyName && row.agencyName.trim() === agencyName
    );

    const hostRanking = guildHosts
      .map(row => ({
        userNo: row.userNo,
        userName: row.userName,
        certification: row.certification,
        region: row.region,
        bindTime: row.bindTime,
        totalIncome: row.totalAmount || 0,
        msgIncome: (row.msgAmount || 0) + (row.burnMsgAmount || 0),
        roomIncome: row.roomGiftAmount || 0,
        callIncome: (row.voiceAmount || 0) + (row.videoAmount || 0) + (row.videoMatchAmount || 0),
        otherIncome: (row.totalAmount || 0) -
          ((row.msgAmount || 0) + (row.burnMsgAmount || 0)) -
          ((row.voiceAmount || 0) + (row.videoAmount || 0) + (row.videoMatchAmount || 0)) -
          (row.roomGiftAmount || 0) -
          (row.giftAmount || 0),
        activeTime: row.activeTime,
        hostRewards: row['Host Rewards'] || 0,
        topHostBonus: row['TOP Host Bonus'] || 0
      }))
      .sort((a, b) => b.totalIncome - a.totalIncome);

    // Get new hosts - hosts whose bindTime falls within the current week
    // Parse week name to get date range (e.g., "12.29-1.4" → 2025-12-29 to 2026-01-04)
    const parseWeekRange = (weekName) => {
      const parts = weekName.split('-');
      const startParts = parts[0].split('.'); // "12.29"
      const endParts = parts[1].split('.');   // "1.4"

      const startMonth = parseInt(startParts[0]);
      const startDay = parseInt(startParts[1]);
      const endMonth = parseInt(endParts[0]);
      const endDay = parseInt(endParts[1]);

      // Determine years
      const startYear = startMonth === 12 ? 2025 : 2026;
      const endYear = endMonth === 12 ? 2025 : 2026;

      const startDate = new Date(startYear, startMonth - 1, startDay);
      const endDate = new Date(endYear, endMonth - 1, endDay);

      return { startDate, endDate };
    };

    const { startDate, endDate } = parseWeekRange(targetWeekName);

    // Parse bindTime to Date, bindTime format: 20251114 (YYYYMMDD number)
    const parseBindTime = (bindTime) => {
      if (!bindTime) return null;
      const str = String(bindTime);
      if (str.length === 8) {
        const year = parseInt(str.substring(0, 4));
        const month = parseInt(str.substring(4, 6)) - 1; // JS months are 0-indexed
        const day = parseInt(str.substring(6, 8));
        const date = new Date(year, month, day);
        if (!isNaN(date.getTime())) return date;
      }
      return null;
    };

    const newHosts = guildHosts
      .filter(row => {
        const bindDate = parseBindTime(row.bindTime);
        if (!bindDate) return false;
        return bindDate >= startDate && bindDate <= endDate;
      })
      .map(row => ({
        userNo: row.userNo,
        userName: row.userName,
        certification: row.certification,
        region: row.region,
        bindTime: row.bindTime,
        totalIncome: row.totalAmount || 0,
        msgIncome: (row.msgAmount || 0) + (row.burnMsgAmount || 0),
        roomIncome: row.roomGiftAmount || 0,
        callIncome: (row.voiceAmount || 0) + (row.videoAmount || 0) + (row.videoMatchAmount || 0),
        otherIncome: (row.totalAmount || 0) -
          ((row.msgAmount || 0) + (row.burnMsgAmount || 0)) -
          ((row.voiceAmount || 0) + (row.videoAmount || 0) + (row.videoMatchAmount || 0)) -
          (row.roomGiftAmount || 0) -
          (row.giftAmount || 0),
        activeTime: row.activeTime
      }))
      .sort((a, b) => b.totalIncome - a.totalIncome);

    res.json({ weeklyStats, hostRanking, newHosts });
  } catch (error) {
    console.error('Guild data error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Search host by userno across all weeks
app.post('/api/search-host', (req, res) => {
  try {
    const { agencyName, userNo } = req.body;

    const weekNames = Object.keys(weekDataCache).sort((a, b) => {
      const parseWeekStart = (name) => {
        const parts = name.split('-')[0].split('.');
        const month = parseInt(parts[0]);
        const day = parseInt(parts[1]);
        const year = month === 12 ? 2025 : 2026;
        return new Date(year, month - 1, day);
      };
      return parseWeekStart(a) - parseWeekStart(b);
    });

    const hostHistory = [];

    weekNames.forEach(name => {
      const data = weekDataCache[name].data;
      const hostData = data.find(
        row => row.userNo == userNo &&
        row.agencyName &&
        row.agencyName.trim() === agencyName
      );

      if (hostData) {
        hostHistory.push({
          weekName: name,
          userName: hostData.userName,
          totalIncome: hostData.totalAmount || 0,
          msgIncome: (hostData.msgAmount || 0) + (hostData.burnMsgAmount || 0),
          roomIncome: hostData.roomGiftAmount || 0,
          callIncome: (hostData.voiceAmount || 0) + (hostData.videoAmount || 0) + (hostData.videoMatchAmount || 0),
          otherIncome: (hostData.totalAmount || 0) -
            ((hostData.msgAmount || 0) + (hostData.burnMsgAmount || 0)) -
            ((hostData.voiceAmount || 0) + (hostData.videoAmount || 0) + (hostData.videoMatchAmount || 0)) -
            (hostData.roomGiftAmount || 0) -
            (hostData.giftAmount || 0),
          activeTime: hostData.activeTime,
          hostRewards: hostData['Host Rewards'] || 0,
          topHostBonus: hostData['TOP Host Bonus'] || 0
        });
      }
    });

    res.json({ hostHistory });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Upload agency info Excel
app.post('/api/agency-info', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const sheets = parseExcel(filePath);

    if (sheets['agency']) {
      agencyInfoCache = sheets['agency'];
      saveAgencyInfoCache();
      res.json({ success: true, rowCount: agencyInfoCache.length });
    } else {
      res.status(400).json({ error: 'Sheet "agency" not found' });
    }
  } catch (error) {
    console.error('Agency info upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all unique countries from agency info
app.get('/api/countries', (req, res) => {
  try {
    if (!agencyInfoCache) {
      return res.json({ countries: [] });
    }

    const countries = new Set();
    agencyInfoCache.forEach(row => {
      if (row['Country']) {
        countries.add(row['Country'].trim());
      }
    });

    res.json({ countries: Array.from(countries).sort() });
  } catch (error) {
    console.error('Countries error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get agencies grouped by country from agency info
app.get('/api/agencies-by-country', (req, res) => {
  try {
    if (!agencyInfoCache) {
      return res.json({ agenciesByCountry: {} });
    }

    // Get sorted week names to find most recent week
    const weekNames = Object.keys(weekDataCache).sort((a, b) => {
      const parseWeekStart = (name) => {
        const parts = name.split('-')[0].split('.');
        const month = parseInt(parts[0]);
        const day = parseInt(parts[1]);
        const year = month === 12 ? 2025 : 2026;
        return new Date(year, month - 1, day);
      };
      return parseWeekStart(a) - parseWeekStart(b);
    });

    const mostRecentWeek = weekNames.length > 0 ? weekNames[weekNames.length - 1] : null;
    const mostRecentData = mostRecentWeek ? weekDataCache[mostRecentWeek].data : [];

    // Calculate total income for each agency in the most recent week
    const agencyWeekIncome = {};
    if (mostRecentData.length > 0) {
      mostRecentData.forEach(row => {
        const agencyName = row.agencyName?.trim();
        if (agencyName) {
          if (!agencyWeekIncome[agencyName]) {
            agencyWeekIncome[agencyName] = 0;
          }
          agencyWeekIncome[agencyName] += row.totalAmount || 0;
        }
      });
    }

    const agenciesByCountry = {};
    agencyInfoCache.forEach(row => {
      const country = row['Country']?.trim();
      const agencyName = row['Agency Name']?.trim();
      if (country && agencyName) {
        if (!agenciesByCountry[country]) {
          agenciesByCountry[country] = [];
        }
        if (!agenciesByCountry[country].includes(agencyName)) {
          agenciesByCountry[country].push(agencyName);
        }
      }
    });

    // Sort agencies within each country by most recent week's total income (descending)
    Object.keys(agenciesByCountry).forEach(country => {
      agenciesByCountry[country].sort((a, b) => {
        const incomeA = agencyWeekIncome[a] || 0;
        const incomeB = agencyWeekIncome[b] || 0;
        return incomeB - incomeA; // descending order
      });
    });

    // Sort countries by total income (descending)
    const countryTotalIncome = {};
    Object.keys(agenciesByCountry).forEach(country => {
      countryTotalIncome[country] = agenciesByCountry[country].reduce((sum, agency) => sum + (agencyWeekIncome[agency] || 0), 0);
    });
    const sortedCountries = Object.keys(agenciesByCountry).sort((a, b) => countryTotalIncome[b] - countryTotalIncome[a]);
    const sortedAgenciesByCountry = {};
    sortedCountries.forEach(country => {
      sortedAgenciesByCountry[country] = agenciesByCountry[country];
    });

    res.json({ agenciesByCountry: sortedAgenciesByCountry });
  } catch (error) {
    console.error('Agencies by country error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get agency info by agencyName
app.post('/api/agency-lookup', (req, res) => {
  try {
    const { agencyName } = req.body;

    if (!agencyInfoCache) {
      return res.json({ country: '', ownerWhatsapp: '', hostInvitationCode: '' });
    }

    const agency = agencyInfoCache.find(row => row['Agency Name'] && row['Agency Name'].trim() === agencyName);

    if (agency) {
      res.json({
        country: agency['Country'] || '',
        ownerWhatsapp: agency['Owner whatsapp'] || '',
        hostInvitationCode: agency['Host Invitation code'] || '',
        agencyOwnerUNO: agency['Agency owner UNO'] || ''
      });
    } else {
      res.json({ country: '', ownerWhatsapp: '', hostInvitationCode: '', agencyOwnerUNO: '' });
    }
  } catch (error) {
    console.error('Agency info lookup error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Search agency by owner UNO
app.post('/api/agency-by-userno', (req, res) => {
  try {
    const { userno } = req.body;
    if (!userno || !agencyInfoCache) {
      return res.json({ agencyName: null });
    }
    const agency = agencyInfoCache.find(row => String(row['Agency owner UNO']) === String(userno));
    if (agency) {
      res.json({ agencyName: agency['Agency Name'] || null });
    } else {
      res.json({ agencyName: null });
    }
  } catch (error) {
    console.error('Agency by userno error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get agency info by name
app.get('/api/agency-info/:name', (req, res) => {
  try {
    const name = req.params.name;
    if (!name || !agencyInfoCache) {
      return res.json({ agencyInfo: null });
    }
    const agency = agencyInfoCache.find(row => row['Agency Name'] === name);
    if (agency) {
      res.json({
        agencyInfo: {
          agencyName: agency['Agency Name'],
          ownerUNO: agency['Agency owner UNO'],
          agencyInvitationCode: agency['Agency Invitation code'],
          hostInvitationCode: agency['Host Invitation code'],
          country: agency['Country'],
          ownerWhatsapp: agency['Owner whatsapp'],
          numberOfHosts: agency['Number of hosts']
        }
      });
    } else {
      res.json({ agencyInfo: null });
    }
  } catch (error) {
    console.error('Agency info error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Clear cache
app.post('/api/clear-cache', (req, res) => {
  Object.keys(weekDataCache).forEach(key => delete weekDataCache[key]);
  saveWeekDataCache();
  res.json({ success: true });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`BD Server running on http://localhost:${PORT}`);
});
