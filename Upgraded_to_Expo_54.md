
# I started thiss series in concavo an d here is the second episode. 

### After doing all I did in concavo, following the instructions, I lastly faced a plugin issue. This is very serious an dafter alot of trial, I realized that the problem was from the babel.config.js:

### The nativewind/babel was the main issue. So, I first added it to my tsconfig.jsos to look like this:

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "jsx": "react",
    "strict": true,
    "baseUrl": "./",
    "paths": {
      "@src/*": ["src/*"]
    },
    "esModuleInterop":true
  },
  "include": ["**/*.ts", "**/*.tsx", "declarations.d.ts", "nativewind-env.d.ts"]
}
``` 

from this:

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "jsx": "react",
    "strict": true,
    "baseUrl": "./",
    "paths": {
      "@src/*": ["src/*"]
    },
    "esModuleInterop":true
  },
  "include": ["**/*.ts", "**/*.tsx", "declarations.d.ts",]
}
```

### Still on the nativewind issue. I noticed also that tailwindcss isn't working, this is how I fix it. 

### After installation: This setups must be checked:

### **Setting up NativeWind in an Expo project involves several steps to integrate Tailwind CSS for styling your React Native application.**

* **Initialize Your Expo Project (if not already done):**

```bash

    npx create-expo-app@latest my-nativewind-app
    cd my-nativewind-app
```

* **Install NativeWind and Tailwind CSS.**


```bash
    npx expo install nativewind tailwindcss
```

* **Initialize Tailwind CSS.**

```bash
    npx tailwindcss init
```

This command creates a `tailwind.config.js` file in your project root. Configure tailwind.config.js.

Update your `tailwind.config.js` to include the **NativeWind preset** and define the content paths where your Tailwind classes will be used.

```js
    /** @type {import('tailwindcss').Config} */
    module.exports = {
      content: [
        "./App.{js,jsx,ts,tsx}",
        "./app/**/*.{js,jsx,ts,tsx}", // Adjust this path based on your project structure
        "./components/**/*.{js,jsx,ts,tsx}", // Add paths to your component folders
      ],
      presets: [require("nativewind/preset")],
      theme: {
        extend: {},
      },
      plugins: [],
    };
```

**Configure babel.config.js.**

Add the `NativeWind Babel plugin` to your `babel.config.js` to ensure Tailwind classes are transformed correctly.

```js
    module.exports = function (api) {
      api.cache(true);
      return {
        presets: ["babel-preset-expo"],
        plugins: ["nativewind/babel"], // Add this line
      };
    };
```

* **Create or Modify `metro.config.js` (for Expo SDK 52+):**

If you are using Expo SDK 52 or higher, you might need to configure Metro.

```js
    // metro.config.js
    const { getDefaultConfig } = require("expo/metro-config");
    const { withNativeWind } = require("nativewind/metro");

    const config = getDefaultConfig(__dirname);

    module.exports = withNativeWind(config, { input: "./global.css" }); // Replace global.css with your CSS file path if different
```

* **Create a `global.css` file (optional, but recommended):**
Create a global.css file in your project root (or as specified in metro.config.js) and import Tailwind's base styles and utilities.
Code

```css
    /* global.css */
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
```

* **Import `global.css` in your App's Entry Point:**

Import the `global.css` file in your main application component (e.g., App.js or _layout.js if using Expo Router).

```js
    // App.js or _layout.js
    import "./global.css"; // Import your CSS file
    // ... your component code
```

Use NativeWind Classes.

Now you can use Tailwind utility classes within your React Native components using the className prop. 

```tsx
    import { Text, View } from "react-native";

    export default function App() {
      return (
        <View className="flex-1 items-center justify-center bg-blue-500">
          <Text className="text-white text-2xl font-bold">Hello NativeWind!</Text>
        </View>
      );
    }
```

Run Your App.


```bash
    npx expo start 
```

### Finally, the only way I could fix he tailwind issue plus the plugin issue is to add this config:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```