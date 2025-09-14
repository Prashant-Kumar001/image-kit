"use client";

import UploadedMediaList from "@/components/UploadedMediaList";
import { useSession } from "next-auth/react";
import React from "react";

const page = () => {

  const { data: user } = useSession();
  console.log("User session:", user);

  
  return (
    <main>
      <UploadedMediaList />
    </main>
  );
};

export default page;
