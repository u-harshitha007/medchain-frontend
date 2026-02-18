import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';

const ParticleLayer = ({ count, speed, color1, color2, radius_scale = 1 }) => {
    const mesh = useRef();
    const { mouse, viewport } = useThree();

    const [positions, initialPositions, colors] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const initPos = new Float32Array(count * 3);
        const cols = new Float32Array(count * 3);
        const c1 = new THREE.Color(color1);
        const c2 = new THREE.Color(color2);

        for (let i = 0; i < count; i++) {
            const radius = (Math.random() * 5 + 1) * radius_scale;
            const angle = Math.random() * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = (Math.random() - 0.5) * 2;

            pos[i * 3] = x;
            pos[i * 3 + 1] = y;
            pos[i * 3 + 2] = z;

            initPos[i * 3] = x;
            initPos[i * 3 + 1] = y;
            initPos[i * 3 + 2] = z;

            const mixed = c1.clone().lerp(c2, Math.random());
            cols[i * 3] = mixed.r;
            cols[i * 3 + 1] = mixed.g;
            cols[i * 3 + 2] = mixed.b;
        }
        return [pos, initPos, cols];
    }, [count, color1, color2, radius_scale]);

    useFrame((state, delta) => {
        if (!mesh.current) return;

        mesh.current.rotation.y += delta * speed;

        const positionsArr = mesh.current.geometry.attributes.position.array;
        const mx = (mouse.x * viewport.width) / 2;
        const my = (mouse.y * viewport.height) / 2;

        for (let i = 0; i < count; i++) {
            const ix = i * 3;
            // Get current world position (rough approximation since mesh rotates)
            // For true gravity we'd need complex math, but a subtle "bend" is enough.
            const dx = positionsArr[ix] - mx;
            const dy = positionsArr[ix + 1] - my;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 3) {
                // Particles bend toward cursor
                const force = (3 - dist) * 0.02;
                positionsArr[ix] -= dx * force;
                positionsArr[ix + 1] -= dy * force;
            }

            // Return to original (relative) position slowly
            positionsArr[ix] += (initialPositions[ix] - positionsArr[ix]) * 0.05;
            positionsArr[ix + 1] += (initialPositions[ix + 1] - positionsArr[ix + 1]) * 0.05;
        }
        mesh.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.03} vertexColors transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
        </points>
    );
};

const RippleEffect = () => {
    const ripples = useRef([]);
    const { mouse, viewport } = useThree();
    const [activeRipples, setActiveRipples] = useState([]);

    useFrame((state, delta) => {
        // Expand and fade ripples
        setActiveRipples(prev =>
            prev.map(r => ({ ...r, radius: r.radius + delta * 4, opacity: r.opacity - delta * 1.5 }))
                .filter(r => r.opacity > 0)
        );
    });

    // Create ripple on click or fast move? User said "cursor movement producing subtle expanding spacetime ripple rings"
    // We'll spawn them periodically if mouse moving
    const lastPos = useRef({ x: 0, y: 0 });
    useFrame((state) => {
        const dx = mouse.x - lastPos.current.x;
        const dy = mouse.y - lastPos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0.05 && Math.random() < 0.2) {
            const mx = (mouse.x * viewport.width) / 2;
            const my = (mouse.y * viewport.height) / 2;
            setActiveRipples(prev => [...prev, { x: mx, y: my, radius: 0.1, opacity: 0.5, id: Math.random() }]);
            lastPos.current = { x: mouse.x, y: mouse.y };
        }
    });

    return (
        <group>
            {activeRipples.map(r => (
                <mesh key={r.id} position={[r.x, r.y, 0]}>
                    <ringGeometry args={[r.radius, r.radius + 0.05, 32]} />
                    <meshBasicMaterial color="#b48ead" transparent opacity={r.opacity} />
                </mesh>
            ))}
        </group>
    );
};

const CosmicBackground = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: '#020005' }}>
            <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                <color attach="background" args={['#010003']} />

                {/* Multi-layered Depth */}
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <ParticleLayer count={3000} speed={0.1} color1="#6366f1" color2="#06b6d4" radius_scale={1} />
                </Float>
                <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
                    <ParticleLayer count={2000} speed={-0.05} color1="#a855f7" color2="#6366f1" radius_scale={1.5} />
                </Float>

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Sparkles count={50} scale={15} size={2} speed={0.5} color="#6366f1" />

                <RippleEffect />

                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} />

                <EffectComposer multisampling={0}>
                    <Bloom luminanceThreshold={0.5} mipmapBlur intensity={2} radius={0.7} />
                    <ChromaticAberration offset={[0.002, 0.002]} />
                    <Noise opacity={0.03} />
                    <Vignette eskil={false} offset={0.1} darkness={1.2} />
                </EffectComposer>
            </Canvas>
        </div>
    );
};

export default CosmicBackground;
