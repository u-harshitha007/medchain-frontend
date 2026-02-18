import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, Float, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const ParticleVortex = () => {
    const mesh = useRef();
    const count = 4000;

    // Generate particles in a galaxy/vortex shape
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const colorInside = new THREE.Color('#ff0080'); // bright pink/purple
        const colorOutside = new THREE.Color('#00dbde'); // cyan

        for (let i = 0; i < count; i++) {
            // Logarithmic spiral or simple spiral distribution
            const radius = Math.random() * Math.random() * 8 + 1; // concentrate near center
            const spinAngle = radius * 2.5;
            const branchAngle = (Math.floor(Math.random() * 3) * Math.PI * 2) / 3; // 3 arms

            const randomAngle = Math.random() * Math.PI * 2;
            const x = Math.cos(spinAngle + branchAngle + randomAngle * 0.1) * radius;
            const z = Math.sin(spinAngle + branchAngle + randomAngle * 0.1) * radius;
            const y = (Math.random() - 0.5) * (Math.exp(-radius * 0.5)) * 2; // Flat near edges, thicker center

            pos[i * 3] = x;
            pos[i * 3 + 1] = y;
            pos[i * 3 + 2] = z;

            // Color gradient based on radius
            const mixedColor = colorInside.clone().lerp(colorOutside, radius / 8);
            colors[i * 3] = mixedColor.r;
            colors[i * 3 + 1] = mixedColor.g;
            colors[i * 3 + 2] = mixedColor.b;
        }
        return { pos, colors };
    }, []);

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.y -= delta * 0.15;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions.pos} itemSize={3} />
                <bufferAttribute attach="attributes-color" count={count} array={positions.colors} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                vertexColors
                transparent
                opacity={0.8}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
            />
        </points>
    );
};

const InteractiveLights = () => {
    const light = useRef();
    const { mouse, viewport } = useThree();

    useFrame((state) => {
        if (light.current) {
            // Smoothly interpolate light position to mouse
            const targetX = (mouse.x * viewport.width) / 2;
            const targetY = (mouse.y * viewport.height) / 2;
            light.current.position.lerp(new THREE.Vector3(targetX, targetY, 2), 0.1);
        }
    });

    return <pointLight ref={light} color="#bd93f9" distance={6} intensity={2} decay={2} />;
};

const CosmicBackground = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: '#030008' }}>
            <Canvas camera={{ position: [0, 5, 8], fov: 55 }}>
                <color attach="background" args={['#030008']} />

                {/* Scene */}
                <group rotation={[Math.PI / 6, 0, 0]}> {/* Tilt the gallery slightly */}
                    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                        <ParticleVortex />
                    </Float>
                </group>

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <InteractiveLights />
                <ambientLight intensity={0.1} />

                {/* Post Processing for Cinematic Feel */}
                <EffectComposer disableNormalPass>
                    <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} radius={0.6} />
                    <Noise opacity={0.05} />
                    <Vignette eskil={false} offset={0.1} darkness={1.1} />
                </EffectComposer>
            </Canvas>
        </div>
    );
};

export default CosmicBackground;
