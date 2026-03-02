import React from "react";

async function page({ params }: { params: Promise<{ pageno: number }> }) {
  const { pageno } = await params;
  const start = (pageno - 1) * 10 + 1;
  const end = pageno * 10;
  let arr = [];
  for (var i = start; i <= end; i++) {
    arr.push(i);
  }
  let pr = [];
  let flg = 1;
  for (var i = start; i <= end; i++) {
    for (var j = 2; j < i; j++) {
      if (i % j == 0) {
        flg = 0;
      }
    }
    if (flg) {
      pr.push(i);
    }
  }
  return (
    <div>
      Numbers between {start}-{end} : {arr.join()}
      <br />
      Prime Numbers between {start}-{end} : {pr.join()}
    </div>
  );
}

export default page;
