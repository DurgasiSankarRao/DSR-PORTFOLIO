"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

interface ContextLossHandlerProps {
  onContextLost: () => void;
}

export default function ContextLossHandler({
  onContextLost,
}: ContextLossHandlerProps) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;

    function handleContextLost(event: Event) {
      event.preventDefault();

      if (process.env.NODE_ENV === "development") {
        console.warn(
          "[DSR Experience] WebGL context lost."
        );
      }

      onContextLost();
    }

    canvas.addEventListener(
      "webglcontextlost",
      handleContextLost
    );

    return () => {
      canvas.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
    };
  }, [gl, onContextLost]);

  return null;
}