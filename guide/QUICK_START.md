# Quick Start Guide

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

Opens at `http://localhost:3000` with hot reload enabled.

---

## What's Included in This Project

### Files & Concepts Demonstrated

#### **Entry Point** (`src/index.js`)
- Imports from multiple modules
- Shows named imports
- Demonstrates code splitting with dynamic import
- HMR setup

#### **Modules** (`src/utils/`, `src/modules/`)
- `helpers.js`: Utility functions (tree-shakeable exports)
- `advanced.js`: Lazy-loaded module (code splitting)

#### **Components** (`src/components/App.jsx`)
- React component
- State management with hooks
- File is processed by babel-loader

#### **Styles**
- `main.css`: Plain CSS (processed by css-loader, style-loader)
- `main.scss`: SCSS with nesting, variables, mixins (sass-loader)
- `components.css`: Component-specific styles
- All combined into bundle (or separate file in production)

#### **Configuration Files**
- `webpack.config.js`: Main webpack configuration
- `.babelrc`: JavaScript transpilation settings
- `postcss.config.js`: CSS post-processing
- `package.json`: Dependencies and scripts

---

## Understanding the Build Process

### Development Build (`npm start`)
```
src/index.js (entry)
    ↓
Babel transpiles JSX/ES6
    ↓
CSS/SCSS loaded via loaders
    ↓
HTML template injected with bundle references
    ↓
Dev server serves from memory
    ↓
HMR watches for changes
    ↓
Browser updates automatically
```

### Production Build (`npm run build`)
```
Source files
    ↓
Loaders transform files
    ↓
Code splitting extracts vendors & common code
    ↓
Minification & compression
    ↓
CSS extracted to separate files
    ↓
Source maps generated
    ↓
Output to dist/
```

---

## Expected Output Structure

### After `npm start`
- Files served from memory (not saved to disk)
- Accessible at `http://localhost:3000`
- Changes trigger HMR

### After `npm run build`
```
dist/
├── index.html                        (auto-generated)
├── main.[contenthash].js             (main bundle)
├── vendors.[contenthash].js          (vendor libraries)
├── common.[contenthash].js           (shared code)
├── main.[contenthash].css            (extracted styles)
├── [number].[contenthash].js         (lazy-loaded modules)
└── images/                           (optimized images)
```

---

## Key Concepts Explained Simply

### **Entry Point**
Where webpack starts reading your code.
```javascript
entry: './src/index.js'
```
Webpack reads this file, finds all imports, and creates a graph.

### **Output**
Where webpack puts the bundled result.
```javascript
output: {
  path: path.resolve(__dirname, 'dist'),
  filename: '[name].[contenthash].js'
}
```

### **Loaders**
Convert files webpack doesn't understand.
- CSS files → JavaScript objects
- SCSS → CSS (via sass-loader)
- JSX → JavaScript (via babel-loader)
- Images → Optimized versions

### **Plugins**
Perform actions on the bundled output.
- Generate HTML files
- Extract CSS to separate files
- Minify code
- Compress assets

### **Code Splitting**
Separate bundles for different parts:
- `vendors`: Third-party libraries (cached)
- `common`: Shared code between chunks
- `main`: Your application code
- Lazy chunks: Only loaded when needed

### **Hot Module Replacement**
Update code without refreshing page.
```javascript
if (module.hot) {
  module.hot.accept('./path', callback);
}
```

---

## Experiments to Try

### 1. **Try Code Splitting**
Click "Load Advanced Module" button in the app to see lazy loading in action.

### 2. **Test Hot Module Replacement**
Edit `src/components/App.jsx` and see changes without page refresh.

### 3. **Check Vendor Extraction**
Build and look at `vendors.[hash].js` - contains React, ReactDOM, etc.

### 4. **Inspect Bundle Size**
```bash
npm run analyze
```
Opens an interactive chart of bundle contents.

### 5. **Try Tree-Shaking**
Edit `src/utils/helpers.js`:
- Add a new export that's never used
- Build with production mode
- The unused function won't appear in bundle

### 6. **Test Caching**
```bash
npm run build
# Note the hash in filename
npm run build
# Hash changes only if content changes
```

---

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm start` | Start dev server with HMR |
| `npm run build` | Production build |
| `npm run build:dev` | Development build to dist/ |
| `npm run analyze` | View bundle composition |

---

## Debugging Tips

### 1. **Check Source Maps**
Browser DevTools → Sources tab → See original files

### 2. **Verify Loaders**
If a file isn't loading, check:
- Correct file extension in webpack.config.js
- Loader rule's `test` pattern matches

### 3. **CSS Not Styling**
- Check CSS is imported in JavaScript
- Verify loader order (right to left)
- Check CSS specificity

### 4. **Bundle Size**
```bash
npm run analyze
```
Identifies large dependencies.

### 5. **Network Tab**
Open DevTools → Network tab
- See which chunks load on demand
- Check file sizes

---

## Next Steps

1. **Modify the App**
   - Edit `src/components/App.jsx`
   - See hot reload in action

2. **Add New Styles**
   - Create `src/styles/new.scss`
   - Import in component
   - See SCSS compilation

3. **Create New Component**
   - Add file in `src/components/`
   - Import and use in App
   - Observe HMR

4. **Test Production Build**
   - Run `npm run build`
   - Open `dist/index.html` in browser
   - Check for minification

5. **Explore webpack.config.js**
   - Try changing output filename pattern
   - Adjust code splitting strategy
   - Modify performance budgets

---

## Questions?

Check `WEBPACK_GUIDE.md` for detailed explanations of each concept.
