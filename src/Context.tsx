import React, { createContext, useEffect, useState } from "react";
import Header from "./components/molecules/Header";
import Aside from "./components/molecules/Aside";

type ThemeType = "system" | "light" | "dark";

type UserContextType = {
  Theme: ThemeType;
  ShowMenu: boolean;
  setTheme: React.Dispatch<React.SetStateAction<ThemeType>>;
  setShowMenu: React.Dispatch<React.SetStateAction<boolean>>;
};

export const UserContext = createContext<UserContextType | null>(null);

const LayoutContext = ({ children }: { children: React.ReactNode }) => {
  const getSystemTheme = (): "light" | "dark" =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  const [Theme, setTheme] = useState<ThemeType>(getSystemTheme());
  const [ShowMenu, setShowMenu] = useState<boolean>(false);

  useEffect(() => {
    let themes: string | undefined;

    if (Theme === "system") {
      const systemTheme = getSystemTheme();
      if (systemTheme) {
        setTheme(systemTheme);
        themes = systemTheme;
      }
    } else {
      themes = Theme;
    }

    if (themes) {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(themes);
    }
  }, [Theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e: MediaQueryListEvent) => {
      if (Theme === "system") {
        const systemTheme = e.matches ? "dark" : "light";
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(systemTheme);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <UserContext.Provider value={{ Theme, setTheme, setShowMenu, ShowMenu }}>
      <div id="container">
        <Header />
        <Aside show={ShowMenu} />
        {children}
      </div>
    </UserContext.Provider>
  );
};

export default LayoutContext;
