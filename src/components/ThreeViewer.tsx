'use client';

import React, { useEffect } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import * as THREE from 'three';

function Model({ url, onLoad }: { url: string; onLoad?: (volume: number) => void }) {
    const geom = useLoader(STLLoader, url);

    useEffect(() => {
        if (geom && onLoad) {
            // Calculate volume
            // This is a rough estimation for closed meshes
            let volume = 0;
            const pos = geom.attributes.position;
            const p1 = new THREE.Vector3();
            const p2 = new THREE.Vector3();
            const p3 = new THREE.Vector3();

            if (geom.index) {
                const index = geom.index;
                for (let i = 0; i < index.count; i += 3) {
                    p1.fromBufferAttribute(pos, index.getX(i));
                    p2.fromBufferAttribute(pos, index.getX(i + 1));
                    p3.fromBufferAttribute(pos, index.getX(i + 2));
                    volume += p1.dot(p2.cross(p3)) / 6.0;
                }
            } else {
                for (let i = 0; i < pos.count; i += 3) {
                    p1.fromBufferAttribute(pos, i);
                    p2.fromBufferAttribute(pos, i + 1);
                    p3.fromBufferAttribute(pos, i + 2);
                    volume += p1.dot(p2.cross(p3)) / 6.0;
                }
            }

            // Convert to cm3 (assuming units are mm, so divide by 1000)
            // Actually usually units are mm. 1000 mm3 = 1 cm3.
            // Wait, 1 cm = 10 mm. 1 cm3 = 1000 mm3.
            // So volume in mm3 / 1000 = volume in cm3.

            onLoad(Math.abs(volume) / 1000);
        }
    }, [geom, onLoad]);

    return (
        <mesh geometry={geom}>
            <meshStandardMaterial color="orange" />
        </mesh>
    );
}

export default function ThreeViewer({ url, onVolumeCalculated }: { url: string; onVolumeCalculated?: (vol: number) => void }) {
    return (
        <div className="h-64 w-full bg-gray-100 rounded-lg overflow-hidden">
            <Canvas shadows camera={{ position: [0, 0, 150], fov: 50 }}>
                <Stage environment="city" intensity={0.6}>
                    <Model url={url} onLoad={onVolumeCalculated} />
                </Stage>
                <OrbitControls autoRotate />
            </Canvas>
        </div>
    );
}
