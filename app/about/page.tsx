import React from "react";

async function Aboutpage() {
  const tempData = await fetch("http:localhost:3000/api/users");
  const data = await tempData.json();
  return (
    <ul>
      {data.map((u: any) => (
        <li>{u.name}</li>
      ))}
    </ul>
  );
}

export default Aboutpage;
