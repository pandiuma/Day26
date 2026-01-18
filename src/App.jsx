import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./routes/Home";
import Blog from "./routes/ssr/Blog";
import UserProfile from "./routes/ssr/UserProfile";
import NewsArticle from "./routes/ssr/NewsArticle";
import CompareSSR from "./routes/ssr/CompareSSR";
import Products from "./routes/ssg/Products";
import ProductDetail from "./routes/ssg/ProductDetail";
import CompareSSG from "./routes/ssg/CompareSSG";
import Revalidate from "./routes/ssg/Revalidate";
import ErrorPage from "./routes/Error";



function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ssr/blog" element={<Blog />} />
        <Route path="/ssr/user/:id" element={<UserProfile />} />
        <Route path="/ssr/news/:slug" element={<NewsArticle />} />
        <Route path="/compare/ssr" element={<CompareSSR />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/compare/ssg" element={<CompareSSG />} />
        <Route path="/revalidate" element={<Revalidate />} />
        <Route path="*" element={<Error />} />

      </Routes>
    </Layout>
  );
}