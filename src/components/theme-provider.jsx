// // /* eslint-disable react/prop-types */
// // import { createContext, useContext, useEffect, useState } from "react";

// // const initialState = {
// //   theme: "system",
// //   setTheme: () => null,
// // };

// // const ThemeProviderContext = createContext(initialState);

// // export function ThemeProvider({
// //   children,
// //   defaultTheme = "system",
// //   storageKey = "vite-ui-theme",
// //   ...props
// // }) {
// //   const [theme, setTheme] = useState(
// //     () => localStorage.getItem(storageKey) || defaultTheme
// //   );

// //   useEffect(() => {
// //     const root = window.document.documentElement;

// //     root.classList.remove("light", "dark");

// //     if (theme === "system") {
// //       const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
// //         .matches
// //         ? "dark"
// //         : "light";

// //       root.classList.add(systemTheme);
// //       return;
// //     }

// //     root.classList.add(theme);
// //   }, [theme]);

// //   const value = {
// //     theme,
// //     setTheme: (theme) => {
// //       localStorage.setItem(storageKey, theme);
// //       setTheme(theme);
// //     },
// //   };

// //   return (
// //     <ThemeProviderContext.Provider {...props} value={value}>
// //       {children}
// //     </ThemeProviderContext.Provider>
// //   );
// // }

// // export const useTheme = () => {
// //   const context = useContext(ThemeProviderContext);

// //   if (context === undefined)
// //     throw new Error("useTheme must be used within a ThemeProvider");

// //   return context;
// // };
// /* eslint-disable react/prop-types */
// import { createContext, useContext } from "react";

// const initialState = {
//   theme: "light",
//   setTheme: () => null,
// };

// const ThemeProviderContext = createContext(initialState);

// export function ThemeProvider({ children, ...props }) {
//   // Force light class once
//   if (typeof document !== "undefined") {
//     const root = document.documentElement;
//     root.classList.remove("dark");
//     root.classList.add("light");
//   }

//   const value = {
//     theme: "light",
//     setTheme: () => {},
//   };

//   return (
//     <ThemeProviderContext.Provider {...props} value={value}>
//       {children}
//     </ThemeProviderContext.Provider>
//   );
// }

// export const useTheme = () => useContext(ThemeProviderContext);
/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect } from "react";

const ThemeProviderContext = createContext({
  theme: "light",
  setTheme: () => {},
});

export function ThemeProvider({ children, ...props }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark");
    root.classList.add("light");
  }, []);

  const value = {
    theme: "light",
    setTheme: () => {},
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeProviderContext);
