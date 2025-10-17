# 🧭 Step-by-step: How to Find the Source of any error E.g, `.chartAt` error

## 1️⃣ **Turn on Full Error Stack Traces**

* **React Native** often hides deep error info.
* Add this early in your app (e.g. at the top of `App.tsx`):

```tsx
import { LogBox } from "react-native";

LogBox.ignoreLogs([]); // show all logs, disable suppression
ErrorUtils.setGlobalHandler((error, isFatal) => {
  console.log("🔥 Global error:", error);
  if (isFatal) {
    alert(`Fatal error: ${error.message}`);
  }
});
```

Now you’ll see where `.charAt` is being called in the stack trace (e.g., which file and line).

## 2️⃣ **Enable Developer Mode Error Overlay**

Make sure you’re running in **development mode** (not production build):

```bash
npx expo start --dev-client
```

Then open the app in your simulator or device, and when the error shows up,
tap **“See more stack frames”** — you’ll see the exact file & line.

## 3️⃣ **Search for `.charAt` in Your Project**

Run in your terminal:

```bash
grep -r ".charAt" src/
```

or (on Windows PowerShell):

```bash
Get-ChildItem -Recurse -Include *.ts,*.tsx | Select-String -Pattern ".charAt"
```

If you find a `.charAt()` call, that’s a suspect line.
It’s likely being used without checking the variable first.


## 54️⃣ Track the “React state update on unmounted component” warning

That second warning means something (like a `setState`) runs after unmount.

To find it:

* Search for all `setState` or `useState` setters in that component.

* Wrap each one in a mounted check:

```tsx
let mounted = true;
useEffect(() => {
  return () => { mounted = false; };
}, []);

if (mounted) setNotification(notification);
```

## 5️⃣ **Use React DevTools Profiler**

You can open the React DevTools with:

```bash
npx react-devtools
```

Then reload your app — it will show which components are updating after unmount.

