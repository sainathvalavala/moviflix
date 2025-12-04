import React from "react";
import { useGetAllGadgetsQuery } from "../../services/gadgetsApi";

function Gadgets() {
  var { isLoading, data } = useGetAllGadgetsQuery();
  return (
    <div>
      <h1 className="text-center mt-3">Gadgets</h1>
      {isLoading && <h5 className="text-center mt-4">Loading...</h5>}
      {!isLoading && (
        <div>
          <ul>
            {data?.gadgets.map((gadget) => {
              return (
                <li>
                  <h3>{gadget.name}</h3>
                  <h3><img src={gadget.image} style={{width:"400px", height:"300px"}}/></h3>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Gadgets;

