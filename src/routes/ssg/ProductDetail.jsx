import { useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import Loader from "../../components/Loader";

function ProductDetail() {
    const { id } = useParams();

    if (!id) return <Loader />;

    return (
        <Layout>
            <h1>Product #{id}</h1>
        </Layout>
    );
}
export default ProductDetail;