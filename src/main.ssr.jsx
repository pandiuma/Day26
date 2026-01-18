import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

export function render(url) {
    return renderToString(
        <HelmetProvider>
            <StaticRouter location={url}>
                <App />
            </StaticRouter>
        </HelmetProvider>
    );
}