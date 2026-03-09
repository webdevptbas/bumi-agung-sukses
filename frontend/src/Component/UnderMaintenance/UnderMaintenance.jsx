import React from "react";
import { Result, Button } from "antd";

const UnderMaintenance = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Result
        status="500"
        title="We’ll be back soon!"
        subTitle="Our website is currently undergoing scheduled maintenance. 
                  We’ll be back online shortly. Thank you for your patience."
        // extra={
        //   <Button type="primary" href="mailto:info@bumiagungsukses.com">
        //     Contact Us
        //   </Button>
        // }
      />
    </div>
  );
};

export default UnderMaintenance;
