import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const FloatingInfinity = ({ 
  width = '100%', 
  height = '400px',
  autoRotate = true,
  mouseControl = true 
}) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const infinityRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75, 
      mountRef.current.clientWidth / mountRef.current.clientHeight, 
      0.1, 
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    mountRef.current.appendChild(renderer.domElement);

    // Create infinity geometry
    const createInfinityGeometry = () => {
      const curve = new THREE.Curve();
      curve.getPoint = function(t) {
        const a = 8;
        const x = a * Math.cos(t * Math.PI * 2) / (1 + Math.sin(t * Math.PI * 2) * Math.sin(t * Math.PI * 2));
        const y = a * Math.sin(t * Math.PI * 2) * Math.cos(t * Math.PI * 2) / (1 + Math.sin(t * Math.PI * 2) * Math.sin(t * Math.PI * 2));
        const z = 0;
        return new THREE.Vector3(x, y, z);
      };
      return new THREE.TubeGeometry(curve, 200, 1.2, 16, true);
    };

    const infinityGeometry = createInfinityGeometry();
    
    // Create transparent glass material with visible edges
    const material = new THREE.MeshPhysicalMaterial({
      transparent: true,
      opacity: 0.15,
      roughness: 0.05,
      metalness: 0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      transmission: 0.8,
      thickness: 1,
      ior: 1.5,
      reflectivity: 1.0
    });

    const infinity = new THREE.Mesh(infinityGeometry, material);
    infinity.castShadow = true;
    infinity.receiveShadow = true;
    scene.add(infinity);

    // Add white wireframe outline for visibility
    const wireframeGeometry = createInfinityGeometry();
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x000384,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    wireframe.scale.set(1.001, 1.001, 1.001);
    infinity.add(wireframe);

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 0.8, 100);
    pointLight1.position.set(-10, 0, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffffff, 0.6, 100);
    pointLight2.position.set(10, 0, -10);
    scene.add(pointLight2);

    // Camera position
    camera.position.z = 15;

    // Store references
    sceneRef.current = scene;
    rendererRef.current = renderer;
    infinityRef.current = infinity;

    // Mouse move handler
    const handleMouseMove = (event) => {
      if (!mouseControl) return;
      const rect = mountRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) - rect.width / 2) / 100;
      mouseRef.current.y = ((event.clientY - rect.top) - rect.height / 2) / 100;
    };

    // Wheel handler
    const handleWheel = (event) => {
      event.preventDefault();
      camera.position.z += event.deltaY * 0.01;
      camera.position.z = Math.max(5, Math.min(30, camera.position.z));
    };

    // Resize handler
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    // Add event listeners
    if (mouseControl) {
      mountRef.current.addEventListener('mousemove', handleMouseMove);
    }
    mountRef.current.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      if (!infinityRef.current || !rendererRef.current || !sceneRef.current) return;

      // Mouse-based rotation
      if (mouseControl) {
        targetRotationRef.current.x = mouseRef.current.y * 0.5;
        targetRotationRef.current.y = mouseRef.current.x * 0.5;

        infinityRef.current.rotation.x += (targetRotationRef.current.x - infinityRef.current.rotation.x) * 0.05;
        infinityRef.current.rotation.y += (targetRotationRef.current.y - infinityRef.current.rotation.y) * 0.05;
      }

      // Continuous animations
      const time = Date.now() * 0.001;
      
      // Floating animation
      infinityRef.current.position.y = Math.sin(time * 0.8) * 0.5;
      
      // Auto rotation
      if (autoRotate) {
        infinityRef.current.rotation.z = Math.sin(time * 0.3) * 0.1;
        if (!mouseControl) {
          infinityRef.current.rotation.y += 0.005;
        }
      }

      // Subtle scale pulsing
      const scale = 1 + Math.sin(time * 1.2) * 0.05;
      infinityRef.current.scale.set(scale, scale, scale);

      // Animate lights
      const lights = sceneRef.current.children.filter(child => child.type === 'PointLight');
      if (lights.length > 0) {
        lights[0].position.x = Math.sin(time * 0.7) * 8;
        lights[0].position.z = Math.cos(time * 0.7) * 8;
      }

      rendererRef.current.render(sceneRef.current, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup function
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      if (mouseControl && mountRef.current) {
        mountRef.current.removeEventListener('mousemove', handleMouseMove);
      }
      if (mountRef.current) {
        mountRef.current.removeEventListener('wheel', handleWheel);
      }
      window.removeEventListener('resize', handleResize);
      
      // Dispose of Three.js resources
      if (infinityGeometry) infinityGeometry.dispose();
      if (wireframeGeometry) wireframeGeometry.dispose();
      if (material) material.dispose();
      if (wireframeMaterial) wireframeMaterial.dispose();
      if (renderer) renderer.dispose();
    };
  }, [width, height, autoRotate, mouseControl]);

  return (
    <div 
      ref={mountRef} 
      style={{ 
        width, 
        height, 
        overflow: 'hidden',
        cursor: mouseControl ? 'grab' : 'default'
      }} 
    />
  );
};

export default FloatingInfinity;