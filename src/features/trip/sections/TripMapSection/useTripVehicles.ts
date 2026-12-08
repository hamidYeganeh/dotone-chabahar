import { useEffect } from "react";
import type { MapCamera, MapVehicle } from "@common/NeshanMap";
import {
  driverArrivalDelay,
  tripEndDelay,
  tripStartDelay,
} from "../../data/request";

type Point = [number, number];

function track(points: Point[]) {
  const longitudeScale = Math.cos((points[0][1] * Math.PI) / 180);
  let length = 0;
  const segments = points.slice(1).flatMap((end, index) => {
    const start = points[index];
    const dx = (end[0] - start[0]) * longitudeScale;
    const dy = end[1] - start[1];
    const distance = Math.hypot(dx, dy);
    if (!distance) return [];
    length += distance;
    return [
      {
        start,
        end,
        distance,
        limit: length,
        bearing: (Math.atan2(dx, dy) * 180) / Math.PI,
      },
    ];
  });
  return (progress: number): Pick<MapVehicle, "position" | "bearing"> => {
    const traveled = Math.max(0, Math.min(1, progress)) * length;
    let low = 0;
    let high = segments.length - 1;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (segments[middle].limit < traveled) low = middle + 1;
      else high = middle;
    }
    const segment = segments[low];
    if (!segment) return { position: points[0], bearing: 0 };
    const { start, end, distance, limit, bearing } = segment;
    const fraction = (traveled - (limit - distance)) / distance;
    return {
      position: [
        start[0] + (end[0] - start[0]) * fraction,
        start[1] + (end[1] - start[1]) * fraction,
      ],
      bearing,
    };
  };
}

export function useTripVehicles(
  camera: MapCamera | null,
  approach: Point[],
  roads: { meters: number; points: Point[] }[],
  journey: Point[] | undefined,
  assignedAt: number | undefined,
  visible: boolean,
) {
  useEffect(() => {
    if (!camera || !visible || assignedAt !== undefined) return;
    const traffic = roads.map(({ points, meters }, i) => ({
      id: "traffic-" + i,
      at: track(points),
      // Alternate local cars near town with traffic farther along district roads.
      offset: Math.random() * (i % 2 ? 1 : Math.min(1, 1500 / meters)),
      duration: Math.max(1000, (meters / (6 + Math.random() * 4)) * 1000),
    }));
    const start = performance.now();
    return runVehicles(camera, (now) =>
      traffic.map(({ id, at, offset, duration }) => {
        const travel = (offset + (now - start) / duration) % 2;
        const forward = travel <= 1;
        const sample = at(forward ? travel : 2 - travel);
        return {
          id,
          position: sample.position,
          bearing: sample.bearing + (forward ? 0 : 180),
        };
      }),
    );
  }, [camera, visible, assignedAt, roads]);

  useEffect(() => {
    if (!camera || !visible || assignedAt === undefined) return;
    const pickup = track(approach);
    const destination = journey && track(journey);
    const elapsedAtStart = Date.now() - assignedAt;
    const start = performance.now();
    return runVehicles(camera, (now) => {
      const elapsed = elapsedAtStart + now - start;
      const sample =
        elapsed < tripStartDelay || !destination
          ? pickup(elapsed / driverArrivalDelay)
          : destination(
              (elapsed - tripStartDelay) / (tripEndDelay - tripStartDelay),
            );
      return [{ id: "assigned", assigned: true, ...sample }];
    });
  }, [camera, visible, assignedAt, approach, journey]);
}

function runVehicles(camera: MapCamera, sample: (now: number) => MapVehicle[]) {
  const headings = new Map<string, number>();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let previous = -Infinity;
  function tick(now: number) {
    const delta = now - previous;
    if (!reduced.matches || delta >= 1000) {
      const vehicles = sample(now);
      for (const car of vehicles) {
        const last = headings.get(car.id) ?? car.bearing;
        const turn = ((((car.bearing - last + 540) % 360) + 360) % 360) - 180;
        car.bearing = (last + turn * (1 - Math.exp(-delta / 140)) + 360) % 360;
        headings.set(car.id, car.bearing);
      }
      camera.showVehicles(vehicles);
      previous = now;
    }
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    camera.showVehicles([]);
  };
}
