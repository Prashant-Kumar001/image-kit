'use client';

import { ImageKitProvider } from "@imagekit/next";
import { SessionProvider } from "next-auth/react";

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT as string;

import React from "react";
const provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider >
      <ImageKitProvider urlEndpoint={urlEndpoint}>{children}</ImageKitProvider>
    </SessionProvider>
  );
};

export default provider;
