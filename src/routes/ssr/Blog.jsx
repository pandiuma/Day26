import Layout from "../../components/Layout";
import SEO from "../../components/SEO";

function Blog() {
    return (
        <Layout>
            <SEO title="SSR Blog" description="Blog rendered on each request" />
            <h1>Blog Listing (SSR)</h1>
        </Layout>
    );
}

export default Blog;