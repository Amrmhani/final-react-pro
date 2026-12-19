import { useParams } from "react-router-dom";

export default function BrandDetails() {

    const { brandId } = useParams();

    return (
        <div>
            <h1>Brand Details</h1>
            <p>Brand ID: {brandId}</p>
        </div>
    );
}