import React from "react";
import ContentComponent from "./ContentComponent";
interface ContentWithImageDesignProps {
  title: string;
  children: React.ReactNode;
  imageSrc?: string;
}

export default function ContentWithImageDesign({
  title,
  children,
  imageSrc,
}: ContentWithImageDesignProps) {
  return (
    <div
      className="p-4 font-sans text-xl w-full"
      style={{ textAlign: "justify" }}
    >
      {/* Container: text left, image right */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "20px",
          alignItems: "flex-start",
        }}
      >
        {/* LEFT: text/content */}
        <div style={{ flex: 1 }}>
          {title && (
            <h2 className="font-bold mb-3" style={{ fontSize: "1.5rem" }}>
              {title}
            </h2>
          )}
          <div>{children}</div>
        </div>

        {/* RIGHT: image */}
        {imageSrc && (
          <div style={{ flex: 1.2, display: "flex", justifyContent: "center" }}>
            <img
              src={imageSrc}
              alt={title}
              style={{ width: "50vw", maxWidth: "500px", borderRadius: "12px" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
