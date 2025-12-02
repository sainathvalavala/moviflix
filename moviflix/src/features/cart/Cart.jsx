// import React from "react";
// import { useSelector } from "react-redux";

// function Cart() {
//   const { cartItems, totalQuantity, totalPrice } = useSelector(
//     (state) => state.cart
//   );

//   return (
//     <div className="container mt-4">
//       <h2>Your Cart</h2>
//       <h5>Total Items: {totalQuantity}</h5>
//       <h4>Total Price: ${totalPrice}</h4>

//       {cartItems.map((item) => (
//         <div key={item.id} className="p-3 border mb-2">
//           <h5>{item.title}</h5>
//           <p>Price: ${item.price}</p>
//           <p>Quantity: {item.quantity}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Cart;
import React from "react";
import { useSelector } from "react-redux";

function Cart() {
  const { cartItems, totalQuantity, totalPrice } = useSelector(
    (state) => state.cart
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-3">🛒 Your Cart</h2>

      <div className="mb-4">
        <h5>Total Items: {totalQuantity}</h5>
        <h4>Total Price: ${totalPrice.toFixed(2)}</h4>
      </div>

      {/* If Cart Empty */}
      {cartItems.length === 0 && (
        <h5 className="text-muted mt-4">Your cart is empty 😕</h5>
      )}

      {/* Cart Items List */}
      {cartItems.map((item) => (
        <div
          key={item.id}
          className="card mb-3 p-3 shadow-sm"
          style={{ maxWidth: "600px" }}
        >
          <div className="row g-0 align-items-center">
            {/* Image */}
            <div className="col-md-3 text-center">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="img-fluid rounded"
                style={{ maxHeight: "120px", objectFit: "cover" }}
              />
            </div>

            {/* Details */}
            <div className="col-md-6">
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text mb-1">
                  <strong>Price:</strong> ${item.price}
                </p>
                <p className="card-text mb-1">
                  <strong>Quantity:</strong> {item.quantity}
                </p>
              </div>
            </div>

            {/* Subtotal */}
            <div className="col-md-3 text-end px-3">
              <h6 className="text-success">
                Subtotal: ${(item.price * item.quantity).toFixed(2)}
              </h6>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;
