import React from "react";

import { Link, useLocation } from "react-router-dom";


function LevDetails(){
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

<Link to={backUrl} className="back-button">
  ← Back to Bike Rent
</Link>

<table className="td-table">
  <thead>
    <tr>
      <th colSpan="2" className="table-title">
        Lev
      </th>
    </tr>
  
   
  </thead>

  <tbody>
    <tr>
      <td> Slot / Lock</td>
      <td className="td-imag"><img src={`${import.meta.env.BASE_URL}images/details/slot1.jpg`} alt="slot1" /> </td>
    </tr>
    <tr>
      <td>Remmen / Brakes</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/rem1.jpg`} alt="rem1" /><img src={`${import.meta.env.BASE_URL}images/details/rem2.png`} alt="rem2" /></td>
    </tr>
    <tr>
      <td>Lichten / Lights</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/light1.jpg`} alt="light1" /></td>
    </tr>
    <tr>
      <td>Versnelling / Gear (3)</td>
      <td className="td-imag"> <img src={`${import.meta.env.BASE_URL}images/details/versnelling2.jpg`} alt="versnelling" /></td>
    </tr>
    
  </tbody>
</table>

<Link
  to={`/rent/lev${location.search}`}
  className="back-button"
>
  ← Back
</Link>

</div>

</div>


);

}

export default LevDetails;