import React, { Suspense, useState } from "react";
import { redirect } from "next/navigation";
import { GetData } from "@/helper/getdata";
import { Profile } from "./profile";
import { GetUser } from "@/helper/getuser";




const USER_API_URL: string | undefined = process.env.NEXT_PUBLIC_USER_DJANGO_API_URL;

const User = async () => {
  return (
    <div className="">
      <div className=" py-5">
        <Suspense fallback={<p>Loading...</p>}>
          <SuspendedData />
        </Suspense>
      </div>
    </div>
  );
};



async function SuspendedData() {
  const isAuthenticated = await GetData(USER_API_URL);
  if (!isAuthenticated) {
    redirect("/login");
  } else {
    const response = await GetUser(USER_API_URL+"/me","POST");
    return <Profile response={response} />
  }
}





export default User


