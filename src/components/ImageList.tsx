import React from "react";

const ImageList = () => {
  return (
    <div className="flex items-center gap-8">
      {[
        "/ticker-image/variant1.jpg",
        "/ticker-image/variant2.jpg",
        "/ticker-image/variant3.jpg",
        "/ticker-image/variant4.jpg",
        "/ticker-image/variant5.png",
      ].map((src, i) => (
        <div key={i} className="w-[400px] h-[500px] shrink-0 overflow-hidden">
          <img
            src={src}
            alt={`image-${i + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageList;
