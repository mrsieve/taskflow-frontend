<div align="center">

# TaskFlow : Modern Task Manager

</div>

## 🛠️ Tech Stack

**ភាសាសរសេរកូដ និង ឧបករណ៍**

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)
![License: Non-Commercial](https://img.shields.io/badge/License-Non--Commercial-orange.svg?style=flat)

---

## ✨ Features

- **គ្រប់គ្រងការងារ**: បន្ថែម និងកែការងារក្នុង popup, ចុចពីរដងលើចំណងជើងដើម្បីប្តូរឈ្មោះលឿន និងចុចលើការងារដើម្បីមើល ឬសរសេរ **Notes**
- **Priority / Category / Due Date**: កំណត់អាទិភាព (Low, Medium, High) ជា Badge ពណ៌, ប្រភេទ (General, Work, Personal, Shopping, Health) និងថ្ងៃកំណត់ ដែលបង្ហាញសញ្ញា **Overdue** ពេលហួសកំណត់
- **Filter និង Search**: ត្រងតាម All, Active, Completed ជាមួយចំនួនការងារ និងស្វែងរកតាមឈ្មោះបានភ្លាមៗ
- **Select Mode**: ជ្រើសរើសការងារច្រើន ដើម្បី Complete ឬ Delete ក្នុងពេលតែមួយ
- **ធុងសម្រាម (Trash)**: Restore, លុបជាអចិន្ត្រៃយ៍ ឬសម្អាតទាំងអស់ ព្រមទាំងមានប៊ូតុង **Undo** ភ្លាមៗក្រោយលុប
- **Stats Dashboard**: បង្ហាញចំនួនការងារកំពុងធ្វើ, បានបញ្ចប់ និងសរុប ជាមួយរបារវឌ្ឍនភាពដែលប្តូរជាពណ៌បៃតងពេលដល់ 100%
- **Analytics**: Donut Chart តាមប្រភេទ (មានចំនួនសរុប, Legend និង Hover Highlight), Bar Chart តាមអាទិភាព និង Line Chart នៃការងារបានបញ្ចប់ក្នុង 7 ថ្ងៃចុងក្រោយ
- **ខ្មែរ / English**: ប្តូរភាសាបានភ្លាមៗ មានឈ្មោះថ្ងៃ និងខែជាភាសាខ្មែរ ព្រមទាំងពាក្យស្វាគមន៍ 4 ពេល (អរុណសួស្តី, សួស្តីពេលរសៀល, សួស្តីពេលល្ងាច, រាត្រីសួស្តី)
- **Dark Mode**: ប្តូរភ្លឺ / ងងឹត ដោយចុចប៊ូតុងតែមួយ
- **Responsive**: ដំណើរការលើ Laptop, Tablet និងទូរស័ព្ទ
- **Accessibility**: ARIA Labels, Focus States និងប្រើ Keyboard បាន
- **ចាំការកំណត់**: ការងារ, ភាសា និង Theme ត្រូវបានរក្សាទុកក្នុង Browser (`localStorage`)
- **ការពារកំហុស**: មាន Error Boundary, Loading Skeleton និង Empty State
- **មាន Unit Test**: ប្រើ Vitest និង Testing Library
- **គ្មាន Backend**: ទិន្នន័យស្ថិតនៅលើឧបករណ៍របស់អ្នកទាំងស្រុង

---

## 📁 Project Structure

```
taskflow-frontend/
├── public/
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx                → Navbar ជាប់ខាងលើ
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx                → ស៊ុមទំព័រទាំងអស់
│   │   ├── TaskForm.jsx              → Form បន្ថែមការងារ
│   │   ├── TaskForm.test.jsx
│   │   ├── TaskAddModal.jsx          → Popup បន្ថែមការងារ
│   │   ├── TaskAddModal.test.jsx
│   │   ├── TaskEditModal.jsx         → Popup កែព័ត៌មានការងារ
│   │   ├── TaskEditModal.test.jsx
│   │   ├── TaskDetailModal.jsx       → Popup មើល និងសរសេរ Notes
│   │   ├── TaskItem.jsx
│   │   ├── TaskItem.test.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskFilter.jsx
│   │   ├── SearchBar.jsx
│   │   ├── BulkActionBar.jsx         → របារសម្រាប់ Select Mode
│   │   ├── StatsDashboard.jsx
│   │   ├── StatsDashboardSkeleton.jsx
│   │   ├── PriorityBadge.jsx
│   │   ├── CategoryBadge.jsx
│   │   ├── CategoryPieChart.jsx
│   │   ├── CategoryPieChart.test.jsx
│   │   ├── PriorityBarChart.jsx
│   │   ├── CompletionTrendChart.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── LanguageToggle.jsx
│   │   ├── ToastContainer.jsx
│   │   ├── ConfirmModal.jsx          → Popup សួរបញ្ជាក់មុនលុប
│   │   ├── ErrorBoundary.jsx
│   │   └── EmptyState.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Analytics.jsx
│   │   ├── About.jsx
│   │   ├── Home.test.jsx
│   │   ├── Trash.jsx
│   │   └── Trash.test.jsx
│   ├── context/
│   │   ├── TaskContext.jsx           → ការងារ និង CRUD
│   │   ├── TaskContext.test.jsx
│   │   ├── ThemeContext.jsx
│   │   ├── LanguageContext.jsx
│   │   ├── LanguageContext.test.jsx
│   │   └── ToastContext.jsx
│   ├── i18n/
│   │   ├── translations.js           → ពាក្យខ្មែរ និង English
│   │   └── extraTranslations.js
│   ├── utils/
│   │   ├── localStorage.js
│   │   ├── date.js
│   │   ├── date.test.js
│   │   ├── khmerDate.js              → ឈ្មោះថ្ងៃ និងខែខ្មែរ
│   │   ├── khmerDate.test.js
│   │   ├── greeting.js               → ពាក្យស្វាគមន៍តាមម៉ោង
│   │   ├── greeting.test.js
│   │   ├── categories.js
│   │   └── analytics.js
│   ├── test/
│   │   └── setup.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## ⌨️ Keyboard

| គ្រាប់ចុច | មុខងារ |
|---|---|
| `Enter` | បន្ថែមការងារក្នុង popup ឬរក្សាទុកឈ្មោះដែលកំពុងកែលឿន |
| `Esc` | បិទ popup បន្ថែម និង popup កែប្រែ ហើយរក្សាទុក រួចបិទ popup Notes |
| `Tab` / `Shift + Tab` | ផ្លាស់ទីរវាងប៊ូតុង និងប្រអប់បញ្ចូល |
| ចុចពីរដងលើចំណងជើង | កែឈ្មោះការងារលឿន |

---

## 📱 Mobile Mode

- Header ចុះជាពីរជួរ ហើយប៊ូតុង **Add Task** ពេញទទឹងនៅក្រោមពាក្យស្វាគមន៍
- ប្រអប់ស្ថិតិ ៣ ប្រអប់នៅតែរៀបជួរតែមួយ
- Popup មានកម្ពស់ត្រឹម 90% នៃអេក្រង់ និង Scroll បាន មិនលើសអេក្រង់
- ប៊ូតុងក្នុង popup ចុះជាជួរឈរ ងាយចុចដោយមេដៃ

---

## 🚀 How to Run

1. Clone Repository ដោយដាក់ឈ្មោះ folder ឲ្យច្បាស់:

   ```bash
   git clone <url-repo> taskflow-frontend
   cd taskflow-frontend
   ```

   ឬបើ Download ZIP ពី GitHub (Code → Download ZIP) សូម Extract រួចចូល folder ដែលបានមក ដែលជាធម្មតាមានឈ្មោះ `taskflow-frontend-main`:

   ```bash
   cd taskflow-frontend-main
   ```

2. ដំឡើង Dependencies:

   ```bash
   npm install
   ```

3. Run Development Server:

   ```bash
   npm run dev
   ```

4. បើក Browser ចូល `http://localhost:5173` ហើយសាកល្បងបន្ថែមការងារ ប្តូរភាសា ប្តូរ Dark Mode និងបើកទំព័រ Analytics។
5. ដើម្បី Run Tests:

   ```bash
   npm run test
   ```

6. ដើម្បី Build សម្រាប់ Production:

   ```bash
   npm run build
   ```

---

## 📄 License

**Non-Commercial License:** អ្នកអាចប្រើ កែប្រែ និងចែកចាយកូដនេះដោយឥតគិតថ្លៃ សម្រាប់តែគោលបំណងមិនមែនពាណិជ្ជកម្ម ហើយត្រូវរក្សាសិទ្ធិម្ចាស់កូដដើម ដូចមានចែងក្នុងឯកសារកម្មសិទ្ធិ។ 

---

## 👤 Author

**Built with ❤️ and code by Mr. Siev E**
