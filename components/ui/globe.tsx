"use client";

import { useEffect, useRef } from "react";
import { Color, Scene, Fog, PerspectiveCamera, Vector3 } from "three";
import ThreeGlobe from "three-globe";
import { Canvas, extend, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import countries from "@/data/globe.json";

/* -------------------- R3F EXTENSION -------------------- */
declare module "@react-three/fiber" {
  interface ThreeElements {
    threeGlobe: ThreeElements["mesh"] & {
      new (): any;
    };
  }
}

extend({ ThreeGlobe });

/* -------------------- CONSTANTS -------------------- */
const RING_PROPAGATION_SPEED = 3;
const ASPECT = 1.2;
const CAMERA_Z = 300;

/* -------------------- TYPES -------------------- */
type Position = {
  order: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  arcAlt: number;
  color: string;
};

export type GlobeConfig = {
  pointSize?: number;
  globeColor?: string;
  showAtmosphere?: boolean;
  atmosphereColor?: string;
  atmosphereAltitude?: number;
  emissive?: string;
  emissiveIntensity?: number;
  shininess?: number;
  polygonColor?: string;
  ambientLight?: string;
  directionalLeftLight?: string;
  directionalTopLight?: string;
  pointLight?: string;
  arcTime?: number;
  arcLength?: number;
  rings?: number;
  maxRings?: number;
  initialPosition?: { lat: number; lng: number };
  autoRotate?: boolean;
  autoRotateSpeed?: number;
};

interface WorldProps {
  globeConfig: GlobeConfig;
  data: Position[];
}

/* -------------------- GLOBE (GEOMETRY ONLY) -------------------- */
export function Globe({ globeConfig, data }: WorldProps) {
  const globeRef = useRef<any>(null);
  const groupRef = useRef<any>(null);

  const defaultProps = {
    pointSize: 1,
    showAtmosphere: true,
    atmosphereColor: "#ffffff",
    atmosphereAltitude: 0.1,
    polygonColor: "rgba(255,255,255,0.7)",
    globeColor: "#1d072e",
    emissive: "#000000",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    arcTime: 2000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    ...globeConfig,
  };

  /* Init globe */
  useEffect(() => {
    if (!globeRef.current && groupRef.current) {
      globeRef.current = new ThreeGlobe();
      groupRef.current.add(globeRef.current);
    }
  }, []);

  useEffect(() => {
  if (!globeRef.current) return;
  globeRef.current.rotation.y = Math.PI / 2;
}, []);

  /* Material */
  useEffect(() => {
    if (!globeRef.current) return;
    const mat = globeRef.current.globeMaterial();
    mat.color = new Color(defaultProps.globeColor);
    mat.emissive = new Color(defaultProps.emissive);
    mat.emissiveIntensity = defaultProps.emissiveIntensity;
    mat.shininess = defaultProps.shininess;
  }, [defaultProps]);

  /* Data */
  useEffect(() => {
    if (!globeRef.current) return;

    const points = data.flatMap((arc) => [
      {
        lat: arc.startLat,
        lng: arc.startLng,
        color: arc.color,
        size: defaultProps.pointSize,
      },
      {
        lat: arc.endLat,
        lng: arc.endLng,
        color: arc.color,
        size: defaultProps.pointSize,
      },
    ]);

    globeRef.current
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.7)
      .hexPolygonColor(() => defaultProps.polygonColor)
      .showAtmosphere(defaultProps.showAtmosphere)
      .atmosphereColor(defaultProps.atmosphereColor)
      .atmosphereAltitude(defaultProps.atmosphereAltitude);

    globeRef.current
      // .arcsData(data)
      // .arcStartLat((d: Position) => d.startLat)
      // .arcStartLng((d: Position) => d.startLng)
      // .arcEndLat((d: Position) => d.endLat)
      // .arcEndLng((d: Position) => d.endLng)
      // .arcColor((d: Position) => d.color)
      // .arcAltitude((d: Position) => d.arcAlt)
      // .arcDashLength(defaultProps.arcLength)
      // // .arcDashGap(15)
      // .arcDashAnimateTime(defaultProps.arcTime);

      globeRef.current
      .arcsData(data)
      .arcStartLat((d: Position) => d.startLat)
      .arcStartLng((d: Position) => d.startLng)
      .arcEndLat((d: Position) => d.endLat)
      .arcEndLng((d: Position) => d.endLng)
      .arcColor((d: Position) => d.color)
      .arcAltitude((d: Position) => d.arcAlt)

      // 🔥 animation behavior
      .arcDashLength(0.9)       // almost full arc
      .arcDashGap(0.8)          // small invisible gap
      .arcDashAnimateTime(2000) // time to go start → end

    // globeRef.current
    //   .pointsData(points)
    //   .pointColor((d: any) => d.color)
    //   .pointsMerge(true)
    //   .pointRadius(2);

    globeRef.current
      .ringsData([])
      .ringColor(() => defaultProps.polygonColor)
      .ringMaxRadius(defaultProps.maxRings)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod(
        (defaultProps.arcTime * defaultProps.arcLength) /
          defaultProps.rings
      );
  }, [data, defaultProps]);

  /* Initial POV */
  // useEffect(() => {
  //   if (!globeRef.current || !globeConfig.initialPosition) return;
  //   globeRef.current.pointOfView(
  //     {
  //       lat: globeConfig.initialPosition.lat,
  //       lng: globeConfig.initialPosition.lng,
  //       altitude: 2.2,
  //     },
  //     0
  //   );
  // }, [globeConfig.initialPosition]);

  return <group ref={groupRef} />;
}

/* -------------------- RENDERER -------------------- */
function WebGLRendererConfig() {
  const { gl, size } = useThree();
  useEffect(() => {
    gl.setPixelRatio(window.devicePixelRatio);
    gl.setSize(size.width, size.height);
    gl.setClearColor(0x000000, 1);
  }, [gl, size]);
  return null;
}

/* -------------------- WORLD (CANVAS) -------------------- */
export function World(props: WorldProps) {
  const { globeConfig } = props;
  const scene = new Scene();
  scene.fog = new Fog(0x000000, 400, 2000);

  return (
    <Canvas
      className="w-full h-full"
      camera={new PerspectiveCamera(50, ASPECT, 180, 1800)}
      scene={scene}
    >
      <WebGLRendererConfig />

      <ambientLight color={globeConfig.ambientLight} intensity={0.6} />
      <directionalLight
        color={globeConfig.directionalLeftLight}
        position={new Vector3(-400, 100, 400)}
      />
      <directionalLight
        color={globeConfig.directionalTopLight}
        position={new Vector3(-200, 500, 200)}
      />
      <pointLight
        color={globeConfig.pointLight}
        position={new Vector3(-200, 500, 200)}
        intensity={0.8}
      />

      <Globe {...props} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minDistance={CAMERA_Z}
        maxDistance={CAMERA_Z}
        autoRotate={globeConfig.autoRotate}
        autoRotateSpeed={globeConfig.autoRotateSpeed}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI - Math.PI / 3}
      />
    </Canvas>
  );
}
