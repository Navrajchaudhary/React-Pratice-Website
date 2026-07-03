import React from "react";
import { SiShopware } from "react-icons/si";

const Logo = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      <SiShopware className="text-xl md:text-2xl text-purple-700" />
      <h2 className="text-md md:text-2xl font-medium md:font-bold">
        Luxe<span className="text-purple-500">Market</span>
      </h2>
    </div>
  );
};

export default Logo;
