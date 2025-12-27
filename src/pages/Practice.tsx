
import { useEffect, useRef, useState } from "react";

import { Card } from "../components/ui/card";
import { Columns } from "lucide-react";
import { Center } from "@react-three/drei";

const EXTERNAL_URL = " http://127.0.0.1:5000";
export default function Practice() {
;

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      {/* {!iframeFailed ? (
        <iframe
          ref={iframeRef}
          src={EXTERNAL_URL}
          width="100%"
          height="100%"
          frameBorder={0}
          allow="fullscreen *; autoplay; encrypted-media; microphone; camera"
          allowFullScreen
          title="External Practice"
          style={{ border: "none", display: "block" }}
          onError={handleIframeError}
        />
      ) : ( */}

        <div
          style={{
            padding: "40px",
            background: "#f5f5f5",
            height: "100%",
          }}
        >
          <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 ">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            {/* <Map className="w-8 h-8 text-primary" /> */}
            <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text">Your Machine Learning Practical Journey</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your practical learning journey through Machine Learning. Navigate modules and track progress in real-time.
          </p>
        </div>
      </Card>
        <div className="text-center mt-4" style={{ width:"50%", display:'flex',flexDirection:"column",justifyContent:"center", alignItems:"center", margin:"0 auto" }}>
        <div>
          <img
            src="./assets/rocket.png"
            alt="Practice Illustration"
            style={{ width: "500px", height: "auto" }}
          />
        </div>
          <a
            href={EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "30px",
              padding: "14px 28px",
              fontSize: "18px",
              background: "#F47434",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              boxShadow: "0 4px 12px rgba(0, 123, 255, 0.3)",
            }}
          >
           Go to your Practice Space
          </a>
          </div>
        </div>

      {/* )} */}
    </div>
  );
}
// import React from "react";

// // const EXTERNAL_PRACTICE_URL = "http://172.20.44.109:5000";
// const EXTERNAL_PRACTICE_URL = "http://172.20.28.180:5000";

// const Practice = () => {
//   const iframeRef = React.useRef<HTMLIFrameElement>(null);
//   const openExternalPractice = () => {
//     window.open(EXTERNAL_PRACTICE_URL, "_blank", "noopener,noreferrer");

//   };

//   return (
//             <iframe
//           ref={iframeRef}
//           src={EXTERNAL_PRACTICE_URL}
//           width="100%"
//           height="100%"
//           frameBorder={0}
//           allow="fullscreen *; autoplay; encrypted-media; microphone; camera"
//           allowFullScreen
//           title="External Practice"
//           style={{ border: "none", display: "block" }}
//           // onError={handleIframeError}
//         />

//   );
// };

// export default Practice;
