import React from "react";
import { Link,useLocation } from "react-router-dom";


function EbikeDetails(){
const location = useLocation();
const params = new URLSearchParams(location.search);
const filter = params.get("filter") || "all";

const backUrl =
  filter === "all"
    ? "/"
    : `/?filter=${encodeURIComponent(filter)}`;

return(

<div className="page">
<div className="container">

<Link to={backUrl} className="back-link">
← Back to Bike Rent
</Link>

<table className="td-table">
  <thead>
    <tr>
      <th colSpan="2" className="table-title">
        Circulaire e-bike
      </th>
    </tr>
  
   
  </thead>

  <tbody>
    <tr>
      <td> Slot / Lock</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/slot1.jpg`} alt="slot1" /></td>
      
    </tr>
    <tr>
      <td>Remmen / Brakes</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/rem1.jpg`} alt="rem1" /></td>
    </tr>
    <tr>
      <td>Lichten / Lights</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/light1.jpg`} alt="light1" /></td>
    </tr>
    <tr>
      <td>Versnelling / Gear (7)</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/versnelling1.png`} alt="versnelling" /></td>
    </tr>
    
  </tbody>
</table>

<Link to={`/rent/ebike${location.search}`} className="back-button">
← Back 
</Link>

</div>

</div>


);

}

export default EbikeDetails;