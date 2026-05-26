# TanChat/TanStar Agency Performance Management System — Functional Documentation

---

## 1. System Overview

This system is a **data dashboard** designed to track the weekly performance of **agencies** on the TanChat/TanStar live streaming platform.

On the platform, agencies manage **hosts** (content creators) who generate revenue through various content types. Agency managers use this system to monitor their hosts' weekly income performance, track new joiners, and analyze trends over time.

---

## 2. Core Concepts

### 2.1 Agency
An entity registered on the platform that manages one or more hosts. Each agency has:
- A unique name
- A home country
- The owner's platform user number (UNO)
- The owner's WhatsApp contact
- A host invitation code (used to recruit new hosts)
- An agency invitation code

### 2.2 Host
A content creator bound to an agency. Each host has:
- A platform user number (`userNo`) — the primary identifier in the system
- A username
- A certification status
- A region
- A binding date (`bindTime`) — the date they joined the agency

### 2.3 Week
The system operates on a **weekly cycle**. Each week is named in "month.day-month.day" format (e.g., "12.29-1.4" means December 29 to January 4). The system is fixed to the **2025-2026 season**: weeks containing December belong to 2025; all other months belong to 2026. This rule applies to both week boundary calculations and host binding date validation.

---

## 3. Income Types

Host-generated income is divided into five categories:

| Category | Description |
|---|---|
| **Message Income** | Revenue from text messaging and "burn message" channels |
| **Room Gift Income** | Revenue from virtual gifts sent inside a live room |
| **Voice Income** | Revenue from one-on-one or group voice calls |
| **Video Income** | Revenue from video calls and video matching |
| **Other Income (1v1 Gifts)** | All income not covered by the above four categories |

**Total income** is the sum of all five categories.

### 3.1 "Other Income" Calculation Discrepancy

"Other income" is calculated slightly differently in two contexts:

- **Agency overview statistics:** `Total – Message – Voice – Video – Room Gift`
- **Individual host detail rows:** `Total – Message – Voice – Video – Room Gift – giftAmount`

This discrepancy exists because the overview statistics and the host detail view were developed independently.

### 3.2 Rewards
In addition to income, two reward types are tracked:
- **Host Reward:** A platform-native reward mechanism
- **TOP Host Bonus:** An additional reward given to high-performing hosts; a host whose TOP Host Bonus is greater than zero is classified as a "TOP Host"

---

## 4. Host Classifications

### 4.1 Active Host
A host whose total income for the week is greater than zero.

### 4.2 New Host
A host whose binding date (`bindTime`) falls within the current week's date range. For example, a host who joined on January 7 during the "1.5-1.11" week is counted as a new host that week. Both the start and end days of the week are included in this check.

### 4.3 TOP Host
A host whose TOP Host Bonus for the week is greater than zero.

---

## 5. Level System

Both agencies and hosts are graded from S to G based on their weekly total income. **The desktop and mobile interfaces use different thresholds** — this is an inconsistency resulting from independent development of the two interfaces.

### 5.1 Agency Levels

| Level | Desktop Threshold | Mobile Threshold |
|---|---|---|
| S | ≥ 100,000,000 | ≥ 5,000,000 |
| A | ≥ 50,000,000 | ≥ 2,000,000 |
| B | ≥ 25,000,000 | ≥ 500,000 |
| C | ≥ 10,000,000 | ≥ 100,000 |
| D | ≥ 5,500,000 | ≥ 50,000 |
| E | ≥ 2,000,000 | ≥ 10,000 |
| F | ≥ 500,000 | ≥ 1,000 |
| G | ≥ 100,000 | ≥ 1 |
| No Level | < 100,000 | 0 |

### 5.2 Host Levels

| Level | Desktop Threshold | Mobile Threshold |
|---|---|---|
| S | ≥ 25,000,000 | ≥ 500,000 |
| A | ≥ 15,000,000 | ≥ 200,000 |
| B | ≥ 7,500,000 | ≥ 50,000 |
| C | ≥ 2,500,000 | ≥ 10,000 |
| D | ≥ 1,000,000 | ≥ 5,000 |
| E | ≥ 500,000 | ≥ 1,000 |
| F | ≥ 100,000 | ≥ 1 |
| G | ≥ 50,000 | — |
| No Level | < 50,000 | 0 |

---

## 6. Data Sources

The system accepts two types of input files.

### 6.1 Weekly Performance Files
Uploaded in Excel format. Each file may contain multiple sheets; each sheet represents one week and the sheet name is the week range (e.g., "1.5-1.11"). A single upload supports up to **20 files**.

**Important rule:** If data for a given week already exists on the server, a newly uploaded file containing the same week name will **not overwrite** the existing data. Only new week names are added to the system.

Each row represents one host's performance record for that week:

| Field | Description |
|---|---|
| `agencyName` | The agency this host belongs to |
| `userNo` | The host's platform user number |
| `userName` | The host's display name |
| `certification` | Certification status |
| `region` | Geographic region |
| `bindTime` | Date the host joined the agency (a number in YYYYMMDD format, e.g., 20251114) |
| `totalAmount` | Total weekly income |
| `msgAmount` | Message income |
| `burnMsgAmount` | Burn message income (counted as part of message income) |
| `roomGiftAmount` | Room gift income |
| `voiceAmount` | Voice call income |
| `videoAmount` | Video call income |
| `videoMatchAmount` | Video match income (counted as part of video income) |
| `giftAmount` | Gift amount (used only in host detail calculations) |
| `activeTime` | Active time for the week — **a raw number in seconds**; shown as raw on desktop, converted to hours on mobile |
| `Host Rewards` | Host reward amount |
| `TOP Host Bonus` | TOP host bonus amount |

### 6.2 Agency Info File
Consists of a single sheet named "agency". Each row describes one agency:

| Field | Description |
|---|---|
| `Agency Name` | Agency name — must **exactly match** the `agencyName` field in weekly data (case-sensitive) |
| `Country` | Country |
| `Agency owner UNO` | The owner's platform user number |
| `Owner whatsapp` | The owner's WhatsApp number |
| `Host Invitation code` | The code hosts use to join this agency |
| `Agency Invitation code` | Agency invitation code |
| `Number of hosts` | Total number of hosts |

---

## 7. User Types and Permission System

### 7.1 Admin
- Can view all agencies
- Can upload weekly data and agency info files
- Can manage sub-accounts (create, edit, delete)
- Can view all account passwords
- Can delete all uploaded data

### 7.2 Sub-Account
Access is restricted by two mechanisms:
- **Country restriction:** Can view all agencies within specified countries
- **Agency restriction:** Can view only specific named agencies

Both restrictions can be combined (country + specific agency is valid).

**Auto-redirect:** A sub-account assigned to exactly 1 agency with no country restrictions is automatically directed to that agency's dashboard upon login — the agency selection screen is skipped.

Sub-accounts cannot upload data or manage other accounts.

---

## 8. User Flows

### 8.1 Session Management
Users log in with an account name and password. Session data is stored locally in the browser; closing and reopening the page keeps the user logged in. Saved session data includes: the logged-in user, the selected agency, and the selected week. The user resumes exactly where they left off.

Language preference is also saved locally and applied automatically on the next login. Supported languages: Chinese, English, Turkish, Arabic, Indonesian.

### 8.2 Admin Flow

```
Login
  └─► Admin Screen
        ├─► Upload Data (weekly Excel files)
        ├─► Upload Agency Info
        ├─► Account Management (sub-accounts)
        └─► Agency Selection (all agencies, grouped by country)
              └─► Agency Dashboard
```

### 8.3 Sub-Account Flow (Multiple Agencies)

```
Login
  └─► Agency Selection Screen (only authorized agencies shown)
        └─► Agency Dashboard
```

### 8.4 Sub-Account Flow (Single Agency)

```
Login
  └─► Agency Dashboard directly (selection screen skipped)
```

---

## 9. Agency Selection Screen

- Agencies are **grouped by country**
- Countries are sorted **descending by total income from the most recently uploaded week**
- Within each country, agencies are also sorted **descending by that week's income**
- Each country group is paginated (20 agencies per page)
- **Text search by agency name** is available
- **Search by owner's user number:** When a purely numeric value is typed into the search box, the system queries which agency owner holds that number. If a match is found, the agency name and a "Go" button appear; pressing Enter or clicking the button navigates directly to that agency's dashboard

---

## 10. Agency Dashboard

### 10.1 Header Bar
Upon entering the dashboard, the following is shown:
- Agency name
- Agency owner's platform user number (click to copy to clipboard)
- Country
- Owner's WhatsApp number (click to copy to clipboard)
- Host invitation code (click to copy to clipboard)
- The agency's level (S-G or No Level) for the selected week and its total income

### 10.2 Week Tabs
All uploaded weeks are shown as tabs. The **most recent week** is selected by default. Clicking a tab switches the overview data to that week.

### 10.3 Overview Cards (Selected Week)

First group:
- Total Income
- Host Rewards
- TOP Host Bonus
- Active Host Count (income > 0)
- New Host Count (joined this week)

Second group:
- Room Gift Income
- Message Income
- Voice Income
- Video Income
- Other Income

### 10.4 Trend Charts
When more than one week of data is loaded, two line charts are displayed:

**Host Trend:** Weekly change in active host count and new host count

**Income Trend:** Weekly change in total income, message income, room gift income, voice/video income, and other income. Values are displayed in millions.

### 10.5 Host Ranking Table

**Week selection:** All uploaded weeks are shown as tabs; the ranking list and new host list update when a different week is selected.

**Three view tabs:**

| Tab | Content |
|---|---|
| All Hosts | All hosts with income > 0, sorted by income descending |
| New Hosts | Hosts who joined the agency this week, sorted by income |
| TOP Hosts | Hosts with TOP Host Bonus > 0 |

**Columns shown per host:**

| Column | Description |
|---|---|
| Name | Host's display name |
| Level | S-G level badge |
| User No | `userNo` (click to copy to clipboard) |
| Certification | Certification status |
| Region | Geographic region |
| Bind Date | Date the host joined the agency (`bindTime`) |
| Total Income | Total income for the week |
| Message Income | Message category income |
| Room Income | Room gift income |
| Call Income | Voice + video combined income |
| Other Income | Other (1v1 gift) income |
| Active Time | Raw numeric value (desktop) |
| Host Reward | Host Reward amount |
| TOP Host Bonus | TOP Host Bonus amount |

Pagination: 20 hosts per page.

### 10.6 Host History Search
Entering a user number (`userNo`) retrieves that host's data across **all uploaded weeks within the currently selected agency**, displayed in a single table. Hosts with the same user number in a different agency are not included.

---

## 11. Account Management (Admin Only)

The admin can create, edit, and delete sub-accounts. Each account configuration includes:
- Account name (cannot be changed after creation)
- Password (can be updated at any time)
- Allowed countries (multi-select)
- Allowed agencies (multi-select) — the agency list is automatically filtered by the selected countries; if no countries are selected, all agencies are listed

The admin account cannot be deleted. Passwords are displayed in plain text on the management panel. Both the account name and password have a "Copy" button for easy distribution.

---

## 12. Data Management and Persistence

### 12.1 Server-Side Storage

| Data | Persistence | How to Delete |
|---|---|---|
| Weekly performance data | Survives server restarts | Only via "Clear All Data" operation |
| Agency info data | Survives server restarts | Replaced when a new agency info file is uploaded |
| User accounts | Survives server restarts | When deleted by the admin |

**Important:** Removing a file name from the uploaded files list does **not** delete the corresponding data from the server. The file name list is purely a display tracking tool. To actually remove data from the server, the "Clear All Data" function must be used — this operation is **irreversible** and deletes all weekly data in the system.

### 12.2 Browser-Side Storage

| Data | When Deleted |
|---|---|
| User session (login state + selected agency + selected week) | On logout |
| Language preference | Persists until the user changes it |
| Uploaded file name list | On "Clear All Data" |

---

## 13. Mobile Interface

Shares exactly the same business logic and data calculations as the desktop interface. The UI is simplified for mobile screens and organized into three tabs:

- **Dashboard:** Overview cards + trend charts + week selector
- **Rankings:** Host ranking list and `userNo` search
- **Accounts:** Admin-only account list; view-only, no editing capability

The mobile host search returns a single week's record for the host, rather than the full multi-week history shown on desktop.

---

## 14. Core Business Rules Summary

1. A host is uniquely identified in the system by the combination of `agencyName + userNo`. The same `userNo` in different agencies is treated as a different host.
2. New host detection is based on the `bindTime` field, which records the platform registration date and cannot be changed.
3. Week boundary checks are inclusive — both the start and end days are included.
4. The agency selection list is always sorted by the income from the **most recently uploaded week**.
5. Income values are floored to integers (no decimals shown).
6. Host search only operates within the **currently selected agency**.
7. The `Agency Name` in the agency info file and `agencyName` in weekly data must match **exactly character by character**, including case.
8. Existing week data is **never overwritten** when a new file containing the same week name is uploaded.
9. The system is designed only for the **2025-2026 season**; year calculation is hardcoded as December = 2025, all other months = 2026.
10. Level calculations are based on the **currently selected week's** total income, not the full season aggregate.
11. The desktop and mobile interfaces use different level thresholds; it is recommended to unify these when migrating to a new system.
