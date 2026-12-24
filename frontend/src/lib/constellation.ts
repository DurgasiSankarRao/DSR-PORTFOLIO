import { constellationConfig } from "@/config/constellation.config";

export interface ConstellationPoint {
  x: number;
  y: number;
}

/**
 * Converts an angle in degrees to radians.
 */
export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculates a point on a circular orbit.
 */
export function getOrbitalPoint(
  centerX: number,
  centerY: number,
  radius: number,
  angle: number,
): ConstellationPoint {
  const radians = degreesToRadians(angle);

  return {
    x: centerX + radius * Math.cos(radians),
    y: centerY + radius * Math.sin(radians),
  };
}

/**
 * Calculates the distance between two points.
 */
export function getPointDistance(
  start: ConstellationPoint,
  end: ConstellationPoint,
): number {
  return Math.hypot(
    end.x - start.x,
    end.y - start.y,
  );
}

/**
 * Calculates a connection line that starts and ends
 * at the boundaries of two circular nodes.
 */
export function getConnectionEndpoints(
  start: ConstellationPoint,
  end: ConstellationPoint,
  startRadius: number,
  endRadius: number,
) {
  const distance = getPointDistance(start, end);

  if (distance === 0 || distance <= startRadius + endRadius) {
    return {
      start,
      end: start,
    };
  }

  const directionX = (end.x - start.x) / distance;
  const directionY = (end.y - start.y) / distance;

  return {
    start: {
      x: start.x + directionX * startRadius,
      y: start.y + directionY * startRadius,
    },
    end: {
      x: end.x - directionX * endRadius,
      y: end.y - directionY * endRadius,
    },
  };
}

/**
 * Generates the configured constellation nodes
 * with their calculated orbital positions.
 */
export function getConstellationNodes() {
  const { canvas, nodes } = constellationConfig;

  return nodes.map((node) => ({
    ...node,
    position: getOrbitalPoint(
      canvas.centerX,
      canvas.centerY,
      canvas.orbitRadius,
      node.angle,
    ),
  }));
}