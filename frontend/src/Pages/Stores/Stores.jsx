import React from "react";
import "../../index.css";
import "./Stores.css";
import { StoreLocationComponent } from "../../Component/Location/LocationComponent";
import { storesItem } from "./StoresItem.js";
import useIsMobile from "../../Util/isMobile.jsx";

const StoresPage = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <div className="layout store-layout">
        <div className="container store-container">
          <div className="store-background">
            <h1 className="title main-store-title">WELCOME TO COMUM</h1>
            {isMobile ? (
              <p className="subtitle main-store-subtitle">
                A destination created for those who ride not just for speed, but
                for identity, style, and community
              </p>
            ) : (
              <p className="subtitle main-store-subtitle">
                A destination created for those who ride not just for speed,{" "}
                <br />
                but for identity, style, and community
              </p>
            )}
          </div>

          {storesItem.map((store, index) => (
            <StoreLocationComponent
              title={store.title}
              address={store.address}
              postCode={store.postCode}
              schedules={store.schedules}
              telp={store.telp}
              mapSrc={store.mapSrc}
              mapTitle={store.mapTitle}
              photos={store.photos}
              inverted={store.inverted}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default StoresPage;
