import React from "react";
import { GithubProvider } from "./context/GithubProvider";
import { ThemeProviderCustom } from "./context/ThemeContext";
import Home from "./pages/Home";

export const App = () => (
  <ThemeProviderCustom>
    <GithubProvider>
      <Home />
    </GithubProvider>
  </ThemeProviderCustom>
);

export default App;
