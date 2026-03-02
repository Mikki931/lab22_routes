import React from "react";

async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(
    `https://68830bcb21fa24876a9c6452.mockapi.io/Student/${id}`,
  );
  const data = await res.json();

  return (
    <div>
      <h1>Name:{data.name}</h1>
      <p>ID: {data.id}</p>
      <p>Role:{data.role}</p>
      <p>City:{data.city}</p>
      <img src={data.img} alt="Student image" />
    </div>
  );
}

export default page;
