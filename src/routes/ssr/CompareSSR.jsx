import Layout from "../../components/Layout";

function CompareSSR() {
    return (
        <Layout>
            <h1>SSR Time: {new Date().toISOString()}</h1>
        </Layout>
    );
}

export default CompareSSR;