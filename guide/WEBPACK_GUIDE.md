# Webpack Concepts Guide

## What is Webpack?

Webpack is a **module bundler** that takes your modular code and dependencies, processes them, and bundles them into optimized files for the browser.

---

## Core Concepts

### 1. **Entry**
The starting point of your application.

```javascript
entry: './src/index.js'
```

- Webpack follows all imports from this file
- Creates a dependency graph
- Can have multiple entries for different parts of your app

### 2. **Output**
Where webpack puts the bundled files.

```javascript
output: {
  path: path.resolve(__dirname, 'dist'),
  filename: '[name].[contenthash].js'
}
```

**Key settings:**
- `path`: Absolute path to output directory
- `filename`: Name pattern for output files
  - `[name]`: Original chunk name
  - `[contenthash]`: Hash based on file contents (cache-busting)
  - `[chunkhash]`: Hash based on chunk contents

### 3. **Loaders**
Transform files as webpack processes them.

**Problem:** Webpack only understands JavaScript. Loaders allow processing of other file types.

```javascript
module: {
  rules: [
    {
      test: /\.css$/,           // Match files
      use: ['style-loader', 'css-loader']  // Loaders to apply
    }
  ]
}
```

**Common loaders:**
- `babel-loader`: Transform modern JavaScript
- `css-loader`: Process CSS imports
- `style-loader`: Inject CSS into DOM
- `sass-loader`: Compile SCSS to CSS
- `file-loader`: Handle images and fonts
- `url-loader`: Convert small assets to base64

**Loader execution:** RIGHT to LEFT
```javascript
use: ['style-loader', 'css-loader', 'sass-loader']
// Executes: sass-loader → css-loader → style-loader
```

### 4. **Plugins**
Perform actions on bundles and compiled assets.

**Difference from loaders:**
- Loaders: Transform specific file types
- Plugins: Perform broader actions (optimization, asset management, etc.)

```javascript
plugins: [
  new HtmlWebpackPlugin({
    template: './src/index.html'
  }),
  new MiniCssExtractPlugin()
]
```

**Common plugins:**
- `HtmlWebpackPlugin`: Generate HTML file with bundles
- `MiniCssExtractPlugin`: Extract CSS to separate files
- `TerserPlugin`: Minify JavaScript
- `CompressionPlugin`: Compress assets with gzip

### 5. **Mode**
Sets the environment configuration.

```javascript
mode: 'development' // or 'production'
```

**Development:**
- No minification
- Source maps enabled
- Readable output
- Faster builds

**Production:**
- Code minification
- Tree-shaking enabled
- Optimized size
- Slower builds (worth it)

---

## Advanced Concepts

### Code Splitting
Load only the code needed for each page/feature.

```javascript
optimization: {
  splitChunks: {
    chunks: 'all',
    cacheGroups: {
      vendor: {
        test: /[\\/]node_modules[\\/]/,
        name: 'vendors',
        priority: 10
      }
    }
  }
}
```

**Benefits:**
- Smaller initial bundle
- Vendor libraries cached separately
- Common code extracted

### Lazy Loading (Dynamic Imports)
Load code on demand.

```javascript
// In src/index.js
const loadAdvanced = () => {
  import('./modules/advanced').then((module) => {
    module.advancedFeature();
  });
};
```

Creates a separate chunk loaded only when needed.

### Hot Module Replacement (HMR)
Update code without full page reload.

```javascript
if (module.hot) {
  module.hot.accept('./components/App', () => {
    console.log('Module updated!');
  });
}
```

**Development Server enables this automatically.**

### Source Maps
Map bundled code back to original source for debugging.

```javascript
devtool: 'eval-source-map'  // Development
devtool: 'source-map'       // Production
```

**Devtool options (fastest to slowest):**
1. `eval`: Fastest, but limited info
2. `eval-source-map`: Good balance
3. `source-map`: Full source map
4. `cheap-source-map`: Faster, single line info

### Asset Modules (Webpack 5+)
Handle images, fonts, and other assets.

```javascript
{
  test: /\.(png|jpg|gif)$/,
  type: 'asset',
  parser: {
    dataUrlCondition: {
      maxSize: 8 * 1024  // Inline if < 8KB
    }
  }
}
```

**Types:**
- `asset/resource`: File output
- `asset/inline`: Data URL
- `asset/source`: Source code
- `asset`: Choose automatically

### Caching Strategy

**Filename patterns:**
- `[name]`: Original name
- `[hash]`: Hash of entire build (not ideal)
- `[contenthash]`: Hash of file contents (BEST)
- `[chunkhash]`: Hash of chunk contents

```javascript
filename: '[name].[contenthash].js'
```

Changes to one file don't invalidate others' caches.

### Tree-Shaking
Remove unused code (production only).

```javascript
// src/utils/helpers.js
export const used = () => {};
export const unused = () => {};

// src/index.js
import { used } from './utils/helpers';
used(); // 'unused' function is removed from bundle
```

**Requirements:**
- ES6 modules (not CommonJS)
- `mode: 'production'`
- Properly configured loaders

---

## Configuration Breakdown

### Resolve
How webpack finds modules.

```javascript
resolve: {
  extensions: ['.js', '.jsx', '.json'],
  alias: {
    '@': path.resolve(__dirname, 'src')
  }
}
```

**extensions**: Order matters! Webpack tries them in order.

### Dev Server
Development server with HMR.

```javascript
devServer: {
  port: 3000,
  hot: true,
  open: true,
  historyApiFallback: true
}
```

**Key options:**
- `hot`: Enable HMR
- `open`: Auto-open browser
- `historyApiFallback`: Route to index.html (SPAs)
- `compress`: Gzip responses

### Performance
Warnings for large assets.

```javascript
performance: {
  maxAssetSize: 512000,        // 512 KB
  maxEntrypointSize: 512000
}
```

---

## Project Structure

```
webpack-sample-project/
├── src/
│   ├── components/
│   │   └── App.jsx
│   ├── modules/
│   │   └── advanced.js       (lazy-loaded)
│   ├── styles/
│   │   ├── main.css
│   │   ├── main.scss
│   │   └── components.css
│   ├── utils/
│   │   └── helpers.js
│   ├── index.html
│   └── index.js              (entry point)
├── dist/                      (generated)
├── webpack.config.js
├── package.json
├── .babelrc
└── postcss.config.js
```

---

## Build Commands

```bash
# Development with hot reload
npm start

# Production build
npm run build

# Development build (debugging)
npm run build:dev

# Analyze bundle size
npm run analyze
```

---

## Best Practices

1. **Use [contenthash] for production builds**
   - Enables long-term caching
   - Each file has unique hash

2. **Extract CSS in production**
   - Separate stylesheets for parallel loading
   - Smaller JavaScript bundles

3. **Enable source maps in development**
   - Better debugging experience
   - Use `eval-source-map` for speed

4. **Code splitting for large apps**
   - Separate vendors
   - Lazy load routes
   - Extract common chunks

5. **Monitor bundle size**
   - Use webpack-bundle-analyzer
   - Set performance budgets

6. **Tree-shake your code**
   - Use ES6 imports/exports
   - Import only what you need
   - Check for side-effects

7. **Optimize images**
   - Use modern formats (WebP)
   - Compress aggressively
   - Lazy load images

---

## Common Troubleshooting

**Issue: Bundle is huge**
- Solution: Code splitting, lazy loading, tree-shaking

**Issue: Slow rebuild in development**
- Solution: Use `eval-source-map`, increase Node memory

**Issue: CSS not loading**
- Solution: Check loader order (right to left), ensure style-loader/MiniCssExtractPlugin

**Issue: Changes not reflecting**
- Solution: Check HMR config, clear dist folder, restart dev server

**Issue: Images not found**
- Solution: Check asset loader config, use require() or import

---

## Resources

- [Webpack Official Docs](https://webpack.js.org)
- [Webpack Concepts](https://webpack.js.org/concepts)
- [Loaders Reference](https://webpack.js.org/loaders)
- [Plugins Reference](https://webpack.js.org/plugins)
