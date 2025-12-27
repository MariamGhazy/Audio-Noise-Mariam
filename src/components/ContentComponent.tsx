import React from "react";

export interface ContentWithImageDesignProps {
  title?: string;
  imageSrc: string;
  children?: React.ReactNode; // text/content on left
  imageAlt?: string;
  list?: React.ReactNode;
}

const ContentWithImageDesign: React.FC<ContentWithImageDesignProps> = ({
  title,
  imageSrc,
  children,
  list,
  imageAlt = "image",
}) => {
  return (
    <div className="flex flex-row items-start gap-10 my-5 w-full">
      {/* LEFT */}
      <div style={{ flex: 1 }}>
        {title && <h2 className="font-bold mb-2">{title}</h2>}
        {list}
        {children}
      </div>

      {/* RIGHT */}
      {imageSrc && (
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{ maxWidth: "100%", height: "auto", borderRadius: "12px" }}
          />
        </div>
      )}
    </div>
  );
};

export default ContentWithImageDesign;
