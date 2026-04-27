# 🌌 AURA INTERFACE - Gesture-Controlled Holographic Web Application

A futuristic, gesture-controlled 3D holographic web interface powered by AI hand tracking (Google MediaPipe), Three.js 3D rendering, and React. Control a mesmerizing 3D object using only your hand gestures via your webcam.

## 🎯 Features

### Gesture Controls

- **👋 Hand Movement Navigation** - Move your hand across the screen to rotate the 3D object in real-time
- **✌️ Pinch to Click** - Bring your thumb and index finger together to "click" and trigger pulse effects on the 3D object
- **👉 Swipe Navigation** - Swipe your hand left or right to navigate between different views or trigger events
- **✋ Hand Raise Menu** - Raise your hand above your head to reveal the control menu
- **🤝 Two-Hand Zoom** - Use both hands together to scale the 3D object up and down

### Visual Features

- **Cyberpunk Aesthetic** - Dark theme with neon cyan and purple glowing effects
- **3D Holographic Object** - Real-time rotating 3D geometries (sphere, torus, cube, icosahedron) with wireframe effects
- **Glassmorphism UI** - Modern frosted glass design with transparency and blur effects
- **Grid Background** - Sci-fi inspired grid pattern that evokes holographic interfaces
- **Neon Color Transitions** - Dynamic color changes based on detected gestures

### Tech Stack

- **React 18** - UI framework with TypeScript
- **Vite** - Lightning-fast build tool
- **Three.js & React Three Fiber** - 3D rendering engine
- **Google MediaPipe Hands** - AI-powered hand tracking and landmark detection
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- A modern browser with WebGL support
- Webcam access permission

### Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open `http://localhost:5173/` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## 📖 How to Use

### Getting Started

1. **Allow Camera Access** - Grant permission for the browser to access your webcam
2. **Wait for Initialization** - The app will load the AI hand tracking models (takes ~3-5 seconds)
3. **See the Interface** - Once ready, you'll see the 3D holographic sphere with status indicators

### Control Guide

| Gesture                      | Action                                             |
| ---------------------------- | -------------------------------------------------- |
| **Hand in front of camera**  | Rotates the 3D object following your hand position |
| **Pinch (thumb + index)**    | Clicks/pulses the object, changes color to magenta |
| **Swipe left/right**         | Triggers navigation, object turns cyan             |
| **Raise hand up high**       | Opens control menu (slides in from right)          |
| **Move both hands apart**    | Zooms out the object                               |
| **Move both hands together** | Zooms in the object                                |

### Control Panel

Click the **MENU** button that appears when you raise your hand to:

- **SELECT GEOMETRY** - Switch between sphere, torus, cube, and icosahedron shapes
- **View gesture guide** - See all available gestures
- **Close menu** - Hide the menu

### Status Indicators

The left panel shows real-time information:

- Current gesture being detected
- Hand presence (Left/Right hand status)
- Object scale percentage
- Gesture name and emoji icon

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Hologram.tsx     # 3D object with effects
│   ├── Scene3D.tsx      # Three.js canvas setup
│   ├── WebcamFeed.tsx   # Camera input handler
│   ├── GestureIndicator.tsx  # Status display
│   └── ControlsPanel.tsx # Menu UI
├── hooks/
│   └── useHandTracking.ts    # MediaPipe hand tracking logic
├── store/
│   └── gestureStore.ts   # Zustand state management
├── utils/
│   └── gestureUtils.ts   # Gesture recognition algorithms
├── App.tsx              # Main component
├── App.css              # Component styles
├── index.css            # Global styles & Tailwind
└── main.tsx            # React entry point
```

## 🧠 How Hand Tracking Works

### MediaPipe Hand Landmarks

The system detects **21 hand landmarks** per hand including:

- Wrist position
- Finger tips and joints
- Palm center
- Finger base positions

### Gesture Recognition Logic

1. **Pinch Detection**: Calculates distance between thumb tip (landmark 4) and index finger tip (landmark 8). When distance < 0.05 (normalized), it's a pinch.

2. **Hand Position to Rotation**: Maps wrist position (landmarks[0]) to 3D rotation:
   - X-axis position → Y-axis 3D rotation (left-right spin)
   - Y-axis position → X-axis 3D rotation (up-down spin)

3. **Swipe Detection**: Tracks wrist velocity by comparing current vs. previous frame position. Velocity > 0.03 = swipe gesture.

4. **Zoom Scaling**: Calculates distance between left and right hand palm centers (landmark 9 for each). Maps distance to scale factor (0.1x to 3x).

5. **Hand Raise Detection**: Checks if wrist Y-position is higher than middle finger joint. Indicates menu trigger.

### Real-time Processing

- Processes ~30 FPS from webcam stream
- AI model runs on the client (no server needed)
- Ultra-low latency (<100ms) gesture recognition

## 🎨 Customization

### Change Default 3D Object

Edit src/App.tsx:

```typescript
const [geometry, setGeometry] = useState<
  "sphere" | "torus" | "cube" | "icosahedron"
>("torus"); // Change default
```

### Modify Color Scheme

Edit tailwind.config.js:

```javascript
colors: {
  'neon-blue': '#00f2ff',      // Primary glow color
  'neon-purple': '#9d00ff',    // Secondary glow color
  'neon-cyan': '#00ffff',      // Accent color
  'dark-bg': '#0a0e27',        // Background
}
```

### Adjust Gesture Sensitivity

Edit src/utils/gestureUtils.ts:

```typescript
export const isPinchGesture = (landmarks: HandLandmark[]): boolean => {
  const distance = calculateDistance(thumbTip, indexTip);
  return distance < 0.05; // Adjust threshold (0 to 1)
};
```

## 🔧 Technical Details

### Hand Tracking Pipeline

```
Camera Feed → MediaPipe Model → 21 Landmarks per Hand
  ↓
Calculate Hand Position & Velocity
  ↓
Recognize Gestures (Pinch, Swipe, Raise)
  ↓
Map to 3D Transformations (Rotation, Scale, Color)
  ↓
Render with Three.js
```

### State Management (Zustand)

The app uses a centralized store for gesture state:

```typescript
interface GestureState {
  leftHand: HandData | null;
  rightHand: HandData | null;
  gesture: string;
  rotation: { x: number; y: number };
  scale: number;
  isClicked: boolean;
}
```

### Performance Optimizations

- ✅ Dynamic imports for MediaPipe (loaded on-demand)
- ✅ Memoized callbacks with useCallback
- ✅ Ref-based video element tracking
- ✅ Three.js optimizations: frustum culling, level-of-detail
- ✅ CSS transforms instead of JS animations where possible

## 🐛 Troubleshooting

### Camera Not Starting

- Check browser console for permission errors
- Ensure camera is not blocked by another app
- Try a different browser (Chrome/Edge recommended)
- Clear browser cache and reload

### Hand Tracking Not Working

- Ensure good lighting (avoid strong backlighting)
- Hand should be fully visible in camera frame
- Try moving hand more deliberately
- Check min/max confidence thresholds in src/hooks/useHandTracking.ts

### Performance Issues

- Reduce gesture detection frequency if FPS drops
- Lower model complexity from `modelComplexity: 1` to `modelComplexity: 0`
- Close other browser tabs/applications
- Check GPU usage in browser DevTools

## 📦 Dependencies

- `react` & `react-dom` - UI framework
- `typescript` - Type safety
- `three` - 3D graphics library
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Useful Three.js components
- `@mediapipe/hands` - Hand tracking AI model
- `@mediapipe/camera_utils` - Webcam handling
- `zustand` - State management
- `tailwindcss` - CSS framework
- `vite` - Build tool

## 📄 License

This project is open source and available under the MIT License.

## 🎬 Next Steps / Future Enhancements

- [ ] Add gesture recordings/playback
- [ ] Multi-gesture combinations (e.g., thumbs up = approve)
- [ ] 3D model importing (.GLB/.GLTF)
- [ ] Gesture customization UI
- [ ] Sound effects & haptic feedback
- [ ] AR mode with device camera
- [ ] Multiplayer hand tracking
- [ ] Data visualization integration
- [ ] Mobile responsiveness improvements
- [ ] Hand pose classification (peace sign, thumbs up, etc.)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork and submit pull requests.

---

**Made with 💜 using React, Three.js, and Google MediaPipe**

_Transform your webcam into a gesture-controlled holographic interface!_
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },

},
])

````

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
````
