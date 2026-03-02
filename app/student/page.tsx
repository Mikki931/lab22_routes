"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

function page() {
  const router = useRouter();
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const fetchData = async () => {
    const res = await fetch(
      "https://68830bcb21fa24876a9c6452.mockapi.io/Student",
    );
    const data = await res.json();
    setData(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <div>Loading....</div>;
  }

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        padding: "1rem",
      }}
    >
      <table
        style={{
          width: "100%",
          tableLayout: "fixed",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th scope="col" style={{ width: "20%" }}>
              Id
            </th>
            <th scope="col" style={{ width: "20%" }}>
              Name
            </th>
            <th scope="col" style={{ width: "20%" }}>
              City
            </th>
            <th scope="col" style={{ width: "20%" }}>
              Role
            </th>
            <th scope="col" style={{ width: "20%" }}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((user: any) => {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.city}</td>
                <td>{user.role}</td>
                <td>
                  <button
                    onClick={() => {
                      router.push(`/student/${user.id}`);
                    }}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default page;
