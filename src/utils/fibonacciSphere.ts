// =============================================================================
// Fibonacci Sphere Distribution Algorithm
// Distributes N points evenly across a sphere surface using the golden angle
// =============================================================================

import * as THREE from 'three';

const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2;
const GOLDEN_ANGLE = 2 * Math.PI * (1 - 1 / GOLDEN_RATIO);

/**
 * Generate evenly distributed points on a sphere surface using the Fibonacci
 * Sphere algorithm. Points are distributed using the golden angle to ensure
 * near-uniform spacing regardless of count.
 */
export function generateFibonacciPoints(
  count: number,
  radius: number = 3.5
): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];

  for (let i = 0; i < count; i++) {
    // y goes from 1 to -1 (top to bottom)
    const y = 1 - (i / (count - 1)) * 2;
    // radius at y
    const radiusAtY = Math.sqrt(1 - y * y);
    // golden angle increment
    const theta = GOLDEN_ANGLE * i;

    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    points.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }

  return points;
}

/**
 * Generate Fibonacci points as raw Float32Array for buffer geometry.
 * More efficient than creating Vector3 objects when used with InstancedMesh.
 */
export function generateFibonacciPositions(
  count: number,
  radius: number = 3.5
): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = GOLDEN_ANGLE * i;

    positions[i * 3] = Math.cos(theta) * radiusAtY * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * radius;
  }

  return positions;
}

/**
 * Get the angular distance between a point on the sphere and the camera.
 * Used for focus detection — smaller angle = more "front facing" = focused.
 */
export function getAngularDistance(
  point: THREE.Vector3,
  cameraPosition: THREE.Vector3,
  sphereCenter: THREE.Vector3 = new THREE.Vector3(0, 0, 0)
): number {
  const toPoint = point.clone().sub(sphereCenter).normalize();
  const toCamera = cameraPosition.clone().sub(sphereCenter).normalize();
  return toPoint.angleTo(toCamera);
}
