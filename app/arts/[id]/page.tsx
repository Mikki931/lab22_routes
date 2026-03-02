import Link from "next/link";
import React from "react";

async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(
    `https://68830bcb21fa24876a9c6452.mockapi.io/arts/${id}`,
  );
  const data = await res.json();

  return (
    <div>
      <h1>Name:{data.name}</h1>
      <p>ID: {data.id}</p>
      <p>Role:{data.contact}</p>
      <img src={data.avatar} alt="Student image" />
      <br />
      <Link href="/arts">Back to Arts</Link>
    </div>
  );
}

export default page;
