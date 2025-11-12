// Home.jsx
import React from "react";
import Main from "../components/Main";
import SectionTwo from "../components/SectionTwo";
import SectionOmrah from "../components/SectionOmrah";
import SectionVipEconomy from "../components/SectionVipEconomy";
import Dina from "../components/Dina";
import HotelCard from "../components/HotelCard";
import BusSection from "../components/BusSection";
import Grid from "../components/Grid";

export default function Home() {
  return (
    <>
      <Main />
      <SectionTwo />
      <SectionOmrah />
      <SectionVipEconomy />
      <Dina />
      <HotelCard />
      <BusSection />
      <Grid />
    </>
  );
}
