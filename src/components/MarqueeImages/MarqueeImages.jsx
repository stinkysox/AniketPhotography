import React from "react";
import Marquee from "react-fast-marquee";
import "./MarqueeImages.css";

const MarqueeImages = () => {
  const categories = {
    "Right Images": [
      {
        imageUrl: "https://i.postimg.cc/brTYPwfC/026A0539.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/1Rc3wJVG/026A0648.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/pXWXZzKg/026A0656.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/3w4wGh2N/026A4347.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/qR2MmGbd/026A7275.jpg",
      },
    ],

    "Left Images": [
      {
        imageUrl: "https://i.postimg.cc/3xwNKmRg/DSC02155.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/8P4sQt1p/DSC02212.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/rFMzPv2Z/DSC02259-1.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/KjFcCgw3/DSC02906.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/25sSFtxw/DSC02955.jpg",
      },
    ],
  };

  const rightImages = categories["Right Images"];
  const leftImages = categories["Left Images"];

  // Generate empty placeholders if no images present
  const generateEmptyImages = (count = 5) =>
    Array.from({ length: count }, (_, i) => (
      <div key={`empty-${i}`} className="empty-img" />
    ));

  // Render images with lazy loading & descriptive alt text
  const renderImages = (imagesArray, direction) => {
    if (!imagesArray || imagesArray.length === 0) return generateEmptyImages();

    return imagesArray.map((imgObj, idx) => (
      <img
        key={`${direction}-${idx}`}
        className="marquee-img"
        src={imgObj.imageUrl}
        alt={`${direction === "right" ? "Right" : "Left"} Slide Image ${
          idx + 1
        }`}
        loading="lazy"
        draggable={false}
      />
    ));
  };

  return (
    <>
      <div className="marquee-container">
        <Marquee
          speed={50}
          gradient={false}
          pauseOnHover={false}
          direction="right"
        >
          {renderImages(rightImages, "right")}
        </Marquee>
      </div>

      <div className="marquee-container">
        <Marquee
          speed={50}
          gradient={false}
          pauseOnHover={false}
          direction="left"
        >
          {renderImages(leftImages, "left")}
        </Marquee>
      </div>
    </>
  );
};

export default MarqueeImages;
