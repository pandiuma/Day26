import Layout from "../components/Layout";
import SEO from "../components/SEO";

function Home() {
    return (
        <Layout>
            <SEO title="Home" description="Top news rendered with SSG" />
            <h1>News Homepage (SSG)</h1>
            <p>Top news articles generated at build time.</p>
        </Layout>
    );
}

export default Home;