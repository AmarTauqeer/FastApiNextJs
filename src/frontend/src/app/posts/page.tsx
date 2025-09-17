import React, { Suspense, useState } from "react";
import { PostDataTable } from "@/components/PostDataTable";
import { GetData } from "@/helper/getdata";
import { redirect } from "next/navigation";

const POST_API_URL: string | undefined = process.env.NEXT_PUBLIC_POST_DJANGO_API_URL;

const Posts = async () => {
  return (
    <div className="">
      <div className=" py-5">
        <h1 className="mb-5 font-bold text-2xl">Post</h1>

        <Suspense fallback={<p>Loading...</p>}>
          <SuspendedData />
        </Suspense>
      </div>
    </div>
  );
};

async function SuspendedData() {
  const response = await GetData(POST_API_URL);
  if (!response) {
    redirect("/login");
  } else {
    return <PostDataTable response={response} />
  }
}

export default Posts;
