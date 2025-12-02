// import React from "react";
// import Button from "react-bootstrap/Button";
// import Card from "react-bootstrap/Card";
// import { useGetAllProductsQuery } from "../../services/productsAp";
// import { Link } from "react-router-dom";

// function Products() {
//   let { isLoading, data } = useGetAllProductsQuery();

//   return (
//     <div>
//       <h2>Products</h2>

//       {isLoading && <h4>Loading...</h4>}
//       {!isLoading && (
//         <div className="d-flex flex-wrap    justify-content-center gap-4">
//           {data?.products.map((product) => {
//             return (
//               <Card
//                 style={{ width: "18rem", height: "32rem" }}
//                 key={product.id}
//               >

//                 <Card.Img
//                   variant="top"
//                   src={product.images[0]}
//                   style={{ width: "100%", height: "280px" }}
//                 />
//                 <Card.Body>
//                   <Card.Title>{product.title}</Card.Title>
//                   <Card.Text className="text-muted" style={{ height: "70px", overflow: "hidden" }}>
//                     {product.description}
//                   </Card.Text>
//                   <div> <b>Price:</b> <i className="text-success fw-bold">{product.price}$</i> </div>
//                   <Link to={`/products/${product.id}`}>
//                     <Button variant="primary">view product details</Button>
//                   </Link>
//                 </Card.Body>
//               </Card>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Products;
import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useGetAllProductsQuery } from "../../services/productsAp";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import FilterBar from "../../Components/FilterBar";

function Products() {
  let { isLoading, data } = useGetAllProductsQuery();
  const { search, category } = useSelector((state) => state.filter);

  // FILTER LOGIC
  const filteredProducts = data?.products
    ?.filter((p) => (category === "all" ? true : p.category === category))
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2 className="text-center mt-3">Products</h2>

      {/* Filter Bar */}
      <FilterBar />

      {isLoading && <h4 className="text-center">Loading...</h4>}

      {!isLoading && (
        <div className="d-flex flex-wrap justify-content-center gap-4">
          {filteredProducts?.map((product) => {
            return (
              <Card
                style={{ width: "18rem", height: "32rem" }}
                key={product.id}
              >
                <Card.Img
                  variant="top"
                  src={product.images[0]}
                  style={{ width: "100%", height: "280px" }}
                />
                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>

                  <Card.Text
                    className="text-muted"
                    style={{ height: "70px", overflow: "hidden" }}
                  >
                    {product.description}
                  </Card.Text>

                  <div>
                    <b>Price:</b>{" "}
                    <i className="text-success fw-bold">{product.price}$</i>
                  </div>

                  <Link to={`/products/${product.id}`}>
                    <Button variant="primary">View Product Details</Button>
                  </Link>
                </Card.Body>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Products;
