import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AgroMartX",
  description: "AgroMartX - Your Trusted Online Marketplace for Agricultural Products",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
