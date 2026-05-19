import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import btnArrowIcon from "/assets/images/btn-arrow.svg";

const TorusHero = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
        camera.position.set(0, 0.18, 4.2);

        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const keyLight = new THREE.DirectionalLight(0xffffff, 3);
        keyLight.position.set(4, 4, 5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x7f8cff, 2);
        rimLight.position.set(-3, 2, -2);
        scene.add(rimLight);

        scene.add(new THREE.AmbientLight(0xffffff, 1.15));

        const modelGroup = new THREE.Group();
        scene.add(modelGroup);

        const loader = new GLTFLoader();
        loader.load("/assets/models/torus-abstract-shape-3.glb", (gltf) => {
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            const maxAxis = Math.max(size.x, size.y, size.z);

            model.position.sub(center);
            model.scale.setScalar(2.45 / maxAxis);
            model.rotation.set(-0.18, -0.32, 0.08);

            model.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.castShadow = false;
                    child.receiveShadow = false;
                }
            });

            modelGroup.add(model);
        });

        const setSize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;

            const width = parent.clientWidth;
            const height = parent.clientHeight;
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        };

        let frameId = 0;
        const clock = new THREE.Clock();

        const render = () => {
            const elapsed = clock.getElapsedTime();
            modelGroup.rotation.y = elapsed * 0.28;
            modelGroup.rotation.x = Math.sin(elapsed * 0.55) * 0.08;
            modelGroup.position.y = Math.sin(elapsed * 0.8) * 0.08;
            renderer.render(scene, camera);
            frameId = window.requestAnimationFrame(render);
        };

        setSize();
        render();
        window.addEventListener("resize", setSize);

        return () => {
            window.removeEventListener("resize", setSize);
            window.cancelAnimationFrame(frameId);
            modelGroup.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.geometry.dispose();
                    const materials = Array.isArray(child.material) ? child.material : [child.material];
                    materials.forEach((material) => material.dispose());
                }
            });
            renderer.dispose();
        };
    }, []);

    return (
        <>
            <div className="hero-sec torus-hero-sec" id="hero">
                <div className="custom-container">
                    <div className="hero-inner">
                        <div className="torus-hero-scene" aria-hidden="true">
                            <canvas ref={canvasRef} />
                        </div>
                        <div className="hero-top">
                            <div className="hero-top-desc">
                                <p>{`"At PHONG DEV, motion, form, and strategy work together to turn abstract ideas into vivid digital experiences."`}</p>
                                <p>{`This experimental scene loads a GLB torus model directly in the browser with Three.js while keeping the original PHONG DEV layout language.`}</p>
                            </div>
                            <div className="author-info">
                                <h4>PHONG DEV Lab</h4>
                                <span>Three.js Prototype</span>
                            </div>
                        </div>
                        <div className="hero-bottom">
                            <div className="left">
                                <h2>Future Form</h2>
                                <h2>In Motion</h2>
                            </div>
                            <Link to="/contact" className="theme-btn">
                                {`Let's Connect`}
                                <img src={btnArrowIcon} alt="icon" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TorusHero;
