# 🎯 MERN + SQL Interview Prep Mind Map

An interactive mind map application for MERN Stack and SQL interview preparation featuring **320+ interview questions** across 57 core topics.

## ✨ Features

- 🗺️ **Interactive Mind Map** - Visual navigation through 6 technology domains
- 💡 **320+ Interview Questions** - Comprehensive coverage with difficulty levels
- 🎯 **Progress Tracking** - Track practiced questions with localStorage persistence
- 💭 **Show/Hide Hints** - Toggle hints for each question
- 🔍 **Zoom & Pan** - Full SVG controls with mouse wheel and keyboard shortcuts
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations

## 🚀 Technologies Covered

- **MongoDB** - Schema, CRUD, Indexes, Aggregation, Transactions
- **Express** - Middleware, REST API, JWT Auth, Security, File Upload
- **React** - Virtual DOM, Hooks, Performance, State Management, Routing
- **Node.js** - Event Loop, Async Patterns, Streams, Clustering, Security
- **SQL** - JOINs, Aggregates, Subqueries, Indexes, Transactions, Window Functions
- **Full-Stack** - System Design, WebSocket, Redis, Deployment, HR/Behavioral

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.3.1** - Build tool and dev server
- **CSS3** - Styling with gradients and animations
- **LocalStorage** - Progress persistence

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/satyam0777/mindmap.git

# Navigate to project directory
cd mindmap

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎮 Usage

1. **Explore Topics** - Click on any colored branch to see topic overview
2. **View Questions** - Click on individual topics to see detailed questions
3. **Track Progress** - Check off questions as you practice them
4. **Toggle Hints** - Click "Show Hints" button to reveal helpful hints
5. **Zoom Controls** - Use `+`/`-` keys or mouse wheel to zoom, `Ctrl+0` to reset
6. **Navigate** - Click "← Back" button or press `Esc` to return

## 📁 Project Structure

```
mindmap/
├── src/
│   ├── components/       # React components
│   │   ├── Header.jsx    # Top navigation
│   │   ├── Tabs.jsx      # Filter tabs
│   │   ├── MindMapSVG.jsx # Interactive SVG mind map
│   │   ├── Panel.jsx     # Detail panel
│   │   ├── Ticker.jsx    # Quick recap ticker
│   │   ├── Legend.jsx    # Technology legend
│   │   ├── Footer.jsx    # Footer with stats
│   │   └── ZoomControls.jsx # Zoom buttons
│   ├── hooks/
│   │   ├── useProgress.js # Progress tracking hook
│   │   └── useZoom.js     # Zoom functionality hook
│   ├── data/
│   │   └── mindmapData.js # All interview data
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── public/               # Static assets
└── package.json          # Dependencies

```

## 🎨 Key Features Details

### Progress Tracking
- Automatically saves your progress in browser localStorage
- Persistent across sessions
- Visual progress percentage in footer
- Motivational messages based on completion

### Interactive Mind Map
- SVG-based with smooth animations
- Pan and zoom with mouse controls
- Keyboard shortcuts for accessibility
- Responsive node layout

### Questions System
- Easy, Medium, and Hard difficulty levels
- Collapsible hints system
- Code examples with syntax highlighting
- External resource links (Documentation, Videos, Practice)

## 👨‍💻 Author

**Satyam Prajapati**

- GitHub: [@satyam0777](https://github.com/satyam0777)
- Portfolio: [satyam-portfolio](https://portfolio-rosy-tau-rws7s0np3k.vercel.app/)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more interview questions
- Improve UI/UX
- Fix bugs
- Add new features

## 🙏 Acknowledgments

Built for placement preparation and interview success. Good luck with your interviews! 🚀

