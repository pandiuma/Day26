import { ViteSSG } from "vite-ssg";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

export const createApp = ViteSSG(App, ({ children }) => (
  <HelmetProvider>
    {children}
  </HelmetProvider>
));