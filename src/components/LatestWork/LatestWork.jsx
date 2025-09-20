import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import "./LatestWork.css";

// Animation configurations
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      when: "beforeChildren",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const initialCategories = {
  Wedding: [
    { imageUrl: "https://i.postimg.cc/qR2MmGbd/026A7275.jpg" },
    { imageUrl: "https://i.postimg.cc/zv6731hn/026A7257.jpg" },
    { imageUrl: "https://i.postimg.cc/tRM2BFcY/026A7258.jpg" },
    { imageUrl: "https://i.postimg.cc/K8XQ2xxb/026A7268.jpg" },
    { imageUrl: "https://i.postimg.cc/wTRFZ7KF/026A7274.jpg" },
    { imageUrl: "https://i.postimg.cc/L8zD4w81/026A7277.jpg" },
    { imageUrl: "https://i.postimg.cc/tgp5sksm/026A7283.jpg" },
    { imageUrl: "https://i.postimg.cc/hGs0Tmx4/026A7288.jpg" },

    { imageUrl: "https://i.postimg.cc/1Rc3wJVG/026A0648.jpg" },
    { imageUrl: "https://i.postimg.cc/pXWXZzKg/026A0656.jpg" },
    { imageUrl: "https://i.postimg.cc/J7bGKRvB/026A7991.jpg" },
    { imageUrl: "https://i.postimg.cc/6qLqQhnh/026A8027.jpg" },
    { imageUrl: "https://i.postimg.cc/L8jC8Yb8/026A1390.jpg" },
    { imageUrl: "https://i.postimg.cc/bw6TJxR8/026A0600.jpg" },
    { imageUrl: "https://i.postimg.cc/PqPM8C6D/026A0611.jpg" },
    { imageUrl: "https://i.postimg.cc/6QgfVBSm/026A0623.jpg" },
    { imageUrl: "https://i.postimg.cc/RFtQXjxV/026A0634.jpg" },
    { imageUrl: "https://i.postimg.cc/SQWf8FGg/026A0640.jpg" },
    { imageUrl: "https://i.postimg.cc/K8YPdKhW/026A0653.jpg" },
    { imageUrl: "https://i.postimg.cc/7LGgZp6M/026A0662.jpg" },

    { imageUrl: "https://i.postimg.cc/HLqbcB8G/026A0667.jpg" },
    { imageUrl: "https://i.postimg.cc/zBTKnKTy/026A0685.jpg" },
    { imageUrl: "https://i.postimg.cc/zv5Wpvk0/026A0693.jpg" },
    { imageUrl: "https://i.postimg.cc/mkN3GCrv/026A0700.jpg" },
    { imageUrl: "https://i.postimg.cc/pr2hz72S/026A1381.jpg" },
    { imageUrl: "https://i.postimg.cc/pXs8Y25J/026A1388.jpg" },
    { imageUrl: "https://i.postimg.cc/YCjFdJ1K/026A1401.jpg" },
    { imageUrl: "https://i.postimg.cc/8z369tHF/026A1405.jpg" },
    { imageUrl: "https://i.postimg.cc/JhkkLZ6p/026A1419.jpg" },
    { imageUrl: "https://i.postimg.cc/pTMnXr3R/026A1432.jpg" },
    { imageUrl: "https://i.postimg.cc/Jn3HymWJ/026A1440.jpg" },
    { imageUrl: "https://i.postimg.cc/BbgFz3Ys/026A1446.jpg" },
    { imageUrl: "https://i.postimg.cc/Wp60zm2K/026A1456.jpg" },
    { imageUrl: "https://i.postimg.cc/gjvsk1gB/026A7948.jpg" },
    { imageUrl: "https://i.postimg.cc/RCfXRnvQ/026A7961.jpg" },
    { imageUrl: "https://i.postimg.cc/zXrpPXBm/026A7972.jpg" },
    { imageUrl: "https://i.postimg.cc/3JF9M54k/026A7975.jpg" },
    { imageUrl: "https://i.postimg.cc/9fnJxd41/026A7995.jpg" },
    { imageUrl: "https://i.postimg.cc/FztGvhVL/026A8005.jpg" },
    { imageUrl: "https://i.postimg.cc/LXgvGJLS/026A8015.jpg" },
    { imageUrl: "https://i.postimg.cc/CKSghVJ9/0D1A0743.jpg" },
    { imageUrl: "https://i.postimg.cc/ZRqzNFGc/0D1A0762.jpg" },
    { imageUrl: "https://i.postimg.cc/MTsx3r7N/0D1A0776.jpg" },
    { imageUrl: "https://i.postimg.cc/6qyKkLz3/0D1A0931.jpg" },
    { imageUrl: "https://i.postimg.cc/C5mZNN5x/0D1A0935.jpg" },
    { imageUrl: "https://i.postimg.cc/3NVhY4bZ/0D1A0940.jpg" },
    { imageUrl: "https://i.postimg.cc/G35dkVhs/0D1A0969.jpg" },
    { imageUrl: "https://i.postimg.cc/J4HmKxGY/0D1A0974.jpg" },
    { imageUrl: "https://i.postimg.cc/t40bc66q/0D1A1091.jpg" },
    { imageUrl: "https://i.postimg.cc/bvgjdFBr/0D1A1096.jpg" },
    { imageUrl: "https://i.postimg.cc/1RC5v4MX/0D1A1103.jpg" },
    { imageUrl: "https://i.postimg.cc/bwbyYgPS/0D1A1116.jpg" },
    { imageUrl: "https://i.postimg.cc/bvhzZnYC/0D1A1125.jpg" },
    { imageUrl: "https://i.postimg.cc/XvkndvpV/0D1A1141.jpg" },
    { imageUrl: "https://i.postimg.cc/pTVRZtFK/0D1A1173.jpg" },
    { imageUrl: "https://i.postimg.cc/9f5fySbB/0D1A1183.jpg" },
    { imageUrl: "https://i.postimg.cc/PqW5y4Fn/0D1A1187.jpg" },
    { imageUrl: "https://i.postimg.cc/26C8KZPb/0D1A1213.jpg" },
    { imageUrl: "https://i.postimg.cc/V64LQN87/0D1A1223.jpg" },
    { imageUrl: "https://i.postimg.cc/wMvx6dx9/0D1A1251.jpg" },
    { imageUrl: "https://i.postimg.cc/d3xs3SDr/0D1A1261.jpg" },
    { imageUrl: "https://i.postimg.cc/6q5qyvcJ/0D1A1267.jpg" },
    { imageUrl: "https://i.postimg.cc/J06nJzYy/0D1A1275.jpg" },
    { imageUrl: "https://i.postimg.cc/jd2CTyCy/0D1A1429.jpg" },
    { imageUrl: "https://i.postimg.cc/fTPyRk0p/0D1A1446.jpg" },
    { imageUrl: "https://i.postimg.cc/vZ6BgMrB/0D1A1451.jpg" },
    { imageUrl: "https://i.postimg.cc/593FbxgW/0D1A1496.jpg" },
    { imageUrl: "https://i.postimg.cc/hPtQGHZz/0D1A1510.jpg" },
    { imageUrl: "https://i.postimg.cc/8PXJftxy/0D1A1533.jpg" },
    { imageUrl: "https://i.postimg.cc/hGTfwgvw/0D1A1535.jpg" },
    { imageUrl: "https://i.postimg.cc/764frcTL/0D1A1545.jpg" },
  ],
  Prewedding: [
    {
      imageUrl: "https://i.postimg.cc/3w4wGh2N/026A4347.jpg",
    },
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
      imageUrl: "https://i.postimg.cc/D0t62nQG/DSC02239.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/cCwgMqj7/026A3839.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/pXMnVThs/026A3866.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/tRxxHPT1/026A3873.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/m231Ps7B/026A3908.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/QdX95yq5/026A3916.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/6Qq8b4gp/026A4355.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/pLq9BJ0S/026A4377.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/LsWnc6FB/026A4428.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/6p0ZmXQY/DSC02119.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/ZqsdJxpN/DSC02125.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/3RP0vrLJ/DSC02197.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/DZWb04PM/DSC02201.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/Ss5CffK4/DSC02248.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/k5gSrp69/DSC02250.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/xCbcnD0r/DSC02257.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/t4yPkT9s/DSC02257-1.jpg",
    },
    {
      imageUrl: "https://i.postimg.cc/J0Vth6ns/DSC02259.jpg",
    },
  ],

  Haldi: [
    { imageUrl: "https://i.postimg.cc/brTYPwfC/026A0539.jpg" },
    { imageUrl: "https://i.postimg.cc/25sSFtxw/DSC02955.jpg" },
    { imageUrl: "https://i.postimg.cc/1zwkQJLC/026A0020.jpg" },
    { imageUrl: "https://i.postimg.cc/50mDHj98/026A0027.jpg" },
    { imageUrl: "https://i.postimg.cc/KjqVNVMz/026A0035.jpg" },
    { imageUrl: "https://i.postimg.cc/brNW18dW/026A0054.jpg" },
    { imageUrl: "https://i.postimg.cc/0jVg4jL9/026A0075.jpg" },
    { imageUrl: "https://i.postimg.cc/gcsPjtr1/026A0103.jpg" },
    { imageUrl: "https://i.postimg.cc/Nf0vH8HF/026A0113.jpg" },
    { imageUrl: "https://i.postimg.cc/m26fNcYw/026A0154.jpg" },
    { imageUrl: "https://i.postimg.cc/6p2sH9zN/026A0550.jpg" },
    { imageUrl: "https://i.postimg.cc/NjW3SWP2/026A0560.jpg" },
    { imageUrl: "https://i.postimg.cc/B63dQ23q/026A0569.jpg" },
    { imageUrl: "https://i.postimg.cc/hjqqzHLR/026A0577.jpg" },
    { imageUrl: "https://i.postimg.cc/PqDjqt8M/026A0588.jpg" },
    { imageUrl: "https://i.postimg.cc/26FN42Gb/026A0592.jpg" },
    { imageUrl: "https://i.postimg.cc/52R407Kf/DSC02872.jpg" },
    { imageUrl: "https://i.postimg.cc/Bn6ZJ9gh/DSC02896.jpg" },
    { imageUrl: "https://i.postimg.cc/zv85M9vF/DSC02900.jpg" },
    { imageUrl: "https://i.postimg.cc/SsWkgySK/DSC02905.jpg" },
    { imageUrl: "https://i.postimg.cc/rsjcLQtX/DSC02930.jpg" },
    { imageUrl: "https://i.postimg.cc/Dw8htQvH/DSC02960.jpg" },
    { imageUrl: "https://i.postimg.cc/Sx34qXjs/DSC02962.jpg" },
    { imageUrl: "https://i.postimg.cc/5NpNcNwY/DSC02965.jpg" },
  ],
};

const LatestWork = () => {
  const categoryKeys = Object.keys(initialCategories);
  const [activeCategory, setActiveCategory] = useState(categoryKeys[0] || "");
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="latest-work">
      <h2>Our Latest Work</h2>

      <div className="category-buttons">
        {categoryKeys.map((category) => (
          <button
            key={category}
            className={category === activeCategory ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          className="image-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          key={activeCategory}
        >
          {initialCategories[activeCategory] &&
          initialCategories[activeCategory].length > 0 ? (
            initialCategories[activeCategory].map((imageObj, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                variants={itemVariants}
                style={{ overflow: "hidden" }}
              >
                <img
                  src={imageObj.imageUrl}
                  alt={`${activeCategory} photo ${index + 1}`}
                  className="gallery-img"
                  onClick={() => setSelectedImage(imageObj.imageUrl)}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              className="empty-images"
              key="empty"
              variants={itemVariants}
            >
              <p className="no-images">No images available in this category.</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="modal"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              alt="Enlarged view"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-image"
            />
            <button
              className="modal-close-btn"
              onClick={() => setSelectedImage(null)}
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="instagram-icon">
        <a
          href="https://www.instagram.com/aniket_photography2?utm_source=ig_web_button_share_sheet&igsh=MWprYXphcmkzemJ5ZQ=="
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={30} />
        </a>
      </div>
    </div>
  );
};

export default LatestWork;
