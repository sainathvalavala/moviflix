// import React from "react";
// import Card from "react-bootstrap/Card";
// import { useParams } from "react-router-dom";
// import { useGetProductDetailsByIdQuery } from "../../services/productsAp";

// function ProducDetails() {
//   var { id } = useParams();
//   var { isLoading, data } = useGetProductDetailsByIdQuery(id);
//   return (
//     <div>
//       <h1>ProductDetails</h1>
//       {isLoading && <h4>Loading..</h4>}
//       {!isLoading && (
//         <>
//           <Card>
//             <Card.Img variant="top" src={data.thumbnail} style={{width:"100%", height:"350px"}} />
//             <Card.Body>
//               <Card.Text>
//                 {data.description}
//               </Card.Text>
//             </Card.Body>
//           </Card>
//           {/* <img src={data.thumbnail} style={{width:"100%", height:"300px"}}/> */}
//         </>
//       )}
//       {/* <h3> Description: {data.description}</h3> */}
//     </div>
//   );
// }

// export default ProducDetails;

import React from "react";
import Card from "react-bootstrap/Card";
import { useParams } from "react-router-dom";
import { useGetProductDetailsByIdQuery } from "../../services/productsAp";
import { Row, Col, Badge } from "react-bootstrap";

function ProductDetails() {
  const { id } = useParams();
  const { isLoading, data } = useGetProductDetailsByIdQuery(id);

  if (isLoading) return <h4 className="text-center mt-5">Loading...</h4>;

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center fw-bold">{data.title}</h2>

      <Row className="g-4">
        {/* LEFT: IMAGE */}
        <Col md={6}>
          <Card className="shadow">
            <Card.Img
              variant="top"
              src={data.thumbnail}
              style={{
                width: "100%",
                height: "400px",
                objectFit: "contain",
                borderRadius: "10px",
              }}
            />
          </Card>
        </Col>

        {/* RIGHT: DETAILS */}
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <h4 className="fw-semibold">{data.brand}</h4>

              <p className="text-muted">{data.description}</p>

              <h3 className="text-success fw-bold">
                ${data.price}
                <span className="fs-6 text-danger ms-2">
                  ({data.discountPercentage}% off)
                </span>
              </h3>

              <p className="mt-3">
                <Badge bg="warning" text="dark">
                  Rating: {data.rating} ⭐
                </Badge>
              </p>

              <p className="fw-semibold">
                Availability:
                <span
                  className={
                    data.availabilityStatus === "In Stock"
                      ? "text-success ms-2"
                      : "text-danger ms-2"
                  }
                >
                  {data.availabilityStatus}
                </span>
              </p>

              <p className="fw-semibold">
                Warranty:{" "}
                <span className="text-primary">{data.warrantyInformation}</span>
              </p>

              <p className="fw-semibold">
                Shipping:{" "}
                <span className="text-info">{data.shippingInformation}</span>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* REVIEWS */}
      <h4 className="mt-5 mb-3 fw-bold">Customer Reviews</h4>
      {data.reviews.map((rev, i) => (
        <Card key={i} className="mb-3 p-3 shadow-sm">
          <h6>
            {rev.reviewerName} ⭐ {rev.rating}
          </h6>
          <p className="text-muted">{rev.comment}</p>
        </Card>
      ))}
    </div>
  );
}

export default ProductDetails;
