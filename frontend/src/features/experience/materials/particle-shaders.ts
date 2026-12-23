export const particleVertexShader = /* glsl */ `
  uniform float uSize;
  uniform float uPixelRatio;

  attribute vec3 color;

  varying vec3 vColor;

  void main() {
    vColor = color;

    vec4 modelPosition =
      modelMatrix * vec4(position, 1.0);

    vec4 viewPosition =
      viewMatrix * modelPosition;

    gl_Position =
      projectionMatrix * viewPosition;

    float perspective =
      1.0 / max(-viewPosition.z, 0.1);

    gl_PointSize = clamp(
      uSize * uPixelRatio * perspective,
      1.0,
      24.0
    );
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform float uOpacity;

  varying vec3 vColor;

  void main() {
    vec2 center =
      gl_PointCoord - vec2(0.5);

    float distanceToCenter =
      length(center);

    if (distanceToCenter > 0.5) {
      discard;
    }

    float glow =
      pow(
        max(0.0, 1.0 - distanceToCenter * 2.0),
        2.0
      );

    float core =
      1.0 - smoothstep(
        0.0,
        0.15,
        distanceToCenter
      );

    float alpha =
      (glow * 0.65 + core * 0.35) * uOpacity;

    gl_FragColor = vec4(vColor, alpha);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;