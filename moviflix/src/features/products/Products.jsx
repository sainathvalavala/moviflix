import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useGetAllProductsQuery } from "../../services/productsAp";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import FilterBar from "../../Components/FilterBar";
import { addToCart } from "../../features/cart/cartSlice";

function Products() {
  const dispatch = useDispatch();
  const { isLoading, data } = useGetAllProductsQuery();
  const { search, category } = useSelector((state) => state.filter);

  // FILTER LOGIC
  const filteredProducts = data?.products
    ?.filter((p) => (category === "all" ? true : p.category === category))
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2 className="text-center mt-3">Products</h2>

      {/* Filter UI */}
      <FilterBar />

      {isLoading && <h4 className="text-center mt-4">Loading...</h4>}

      {!isLoading && (
        <div className="d-flex flex-wrap justify-content-center gap-4 mt-4">
          {filteredProducts?.map((product) => (
            <Card
              key={product.id}
              style={{
                width: "19rem",
                height: "34rem",
                display: "flex",
                flexDirection: "column",
                borderRadius: "12px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              }}
            >
              <Card.Img
                variant="top"
                src={product.images[0]}
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "contain",
                  borderTopLeftRadius: "12px",
                  borderTopRightRadius: "12px",
                }}
              />

              <Card.Body
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <Card.Title style={{ fontSize: "1.1rem", fontWeight: "600" }}>
                    {product.title}
                  </Card.Title>

                  <Card.Text
                    className="text-muted"
                    style={{
                      height: "70px",
                      overflow: "hidden",
                      fontSize: "0.9rem",
                    }}
                  >
                    {product.description}
                  </Card.Text>

                  <div className="mt-2">
                    <b>Price:</b>{" "}
                    <span className="text-success fw-bold">
                      {product.price}$
                    </span>
                  </div>
                </div>

                <div className="mt-3 d-flex flex-column gap-2">
                  <Link to={`/products/${product.id}`}>
                    <Button variant="primary" className="w-100">
                      View Details
                    </Button>
                  </Link>

                  <Button
                    variant="success"
                    className="w-100"
                    onClick={() => dispatch(addToCart(product))}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
