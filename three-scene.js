/* ==========================================================================
   FORZA CAFE - THREE.JS INTERACTIVE BACKGROUND SCENE
   ========================================================================== */

(function () {
    let scene, camera, renderer;
    let floatingObjects = [];
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    // Materials Configuration
    const goldMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.9,
        roughness: 0.1,
        flatShading: false
    });

    const bronzeMaterial = new THREE.MeshStandardMaterial({
        color: 0x9a7b1c,
        metalness: 0.8,
        roughness: 0.2,
        flatShading: false
    });

    const darkEspressoMaterial = new THREE.MeshStandardMaterial({
        color: 0x1f150e,
        metalness: 0.5,
        roughness: 0.4,
        flatShading: false
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.25,
        roughness: 0.1,
        metalness: 0.1,
        transmission: 0.9, // glass translucency
        thickness: 1.5
    });

    function init() {
        const canvas = document.getElementById('three-bg');
        if (!canvas) return;

        // 1. Scene Setup
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x060606, 0.015);

        // 2. Camera Setup
        camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 25;

        // 3. Renderer Setup
        renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        // 4. Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
        scene.add(ambientLight);

        // Warm Golden Lights
        const mainLight = new THREE.DirectionalLight(0xffdf00, 1.8);
        mainLight.position.set(10, 20, 15);
        scene.add(mainLight);

        const fillLight = new THREE.PointLight(0xd4af37, 2, 50);
        fillLight.position.set(-15, -10, 10);
        scene.add(fillLight);

        const neonBacklight = new THREE.PointLight(0xff7700, 1.5, 40);
        neonBacklight.position.set(0, 0, -10);
        scene.add(neonBacklight);

        // 5. Generate Floating 3D Meshes
        createFloatingItems();

        // 6. Event Listeners
        window.addEventListener('resize', onWindowResize, false);
        document.addEventListener('mousemove', onMouseMove, false);
        document.addEventListener('touchmove', onTouchMove, { passive: true });

        // Start Animation Loop
        animate();
    }

    // Creating procedural cafe-themed geometric representations
    function createFloatingItems() {
        const geometries = [];

        // Coffee Bean (Scaled squash sphere)
        const coffeeGeo = new THREE.SphereGeometry(1.2, 16, 16);
        coffeeGeo.scale(1.2, 0.7, 0.7); // make bean-like shape
        geometries.push({ geo: coffeeGeo, mat: darkEspressoMaterial, name: 'bean' });

        // Donut / Bagel (Torus)
        const donutGeo = new THREE.TorusGeometry(1, 0.4, 12, 24);
        geometries.push({ geo: donutGeo, mat: goldMaterial, name: 'donut' });

        // Pizza Slice (Cone with 3 segments)
        const pizzaGeo = new THREE.ConeGeometry(1.5, 2.5, 3);
        geometries.push({ geo: pizzaGeo, mat: bronzeMaterial, name: 'pizza' });

        // Burger Bun (Cylinder)
        const bunGeo = new THREE.CylinderGeometry(1.3, 1.3, 0.6, 16);
        geometries.push({ geo: bunGeo, mat: goldMaterial, name: 'burger' });

        // Floating Bubbles / Glass Spheres
        const bubbleGeo = new THREE.SphereGeometry(0.8, 16, 16);
        geometries.push({ geo: bubbleGeo, mat: glassMaterial, name: 'bubble' });

        // Generate 25 floating items scattered in a 3D box
        const numItems = 25;
        for (let i = 0; i < numItems; i++) {
            const index = Math.floor(Math.random() * geometries.length);
            const itemData = geometries[index];
            
            const mesh = new THREE.Mesh(itemData.geo, itemData.mat);
            
            // Random positioning inside camera viewport range
            mesh.position.x = (Math.random() - 0.5) * 45;
            mesh.position.y = (Math.random() - 0.5) * 35;
            mesh.position.z = (Math.random() - 0.5) * 15 - 5;
            
            // Random rotations
            mesh.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );

            // Set custom properties for animation calculations
            const floatData = {
                mesh: mesh,
                originalX: mesh.position.x,
                originalY: mesh.position.y,
                originalZ: mesh.position.z,
                rotSpeedX: (Math.random() - 0.5) * 0.015,
                rotSpeedY: (Math.random() - 0.5) * 0.015,
                rotSpeedZ: (Math.random() - 0.5) * 0.015,
                floatSpeed: 0.001 + Math.random() * 0.002,
                floatOffset: Math.random() * 100,
                amplitude: 1.5 + Math.random() * 2.5,
                interactFactor: 0.1 + Math.random() * 0.4
            };

            floatingObjects.push(floatData);
            scene.add(mesh);
        }
    }

    function onWindowResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function onMouseMove(event) {
        // Normalize mouse coordinates: -1 to 1
        mouse.targetX = (event.clientX - windowHalfX) / windowHalfX;
        mouse.targetY = (event.clientY - windowHalfY) / windowHalfY;
    }

    function onTouchMove(event) {
        if (event.touches.length > 0) {
            mouse.targetX = (event.touches[0].clientX - windowHalfX) / windowHalfX;
            mouse.targetY = (event.touches[0].clientY - windowHalfY) / windowHalfY;
        }
    }

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        // Smooth easing for mouse movement coordinates
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        const time = Date.now();

        // Animate floating items
        floatingObjects.forEach(obj => {
            const mesh = obj.mesh;

            // 1. Slow continuous rotation with extra rotation based on mouse coordinates
            mesh.rotation.x += obj.rotSpeedX + (mouse.y * 0.005);
            mesh.rotation.y += obj.rotSpeedY + (mouse.x * 0.005);
            mesh.rotation.z += obj.rotSpeedZ;

            // 2. Continuous vertical floating bobbing (sine wave)
            const bobbing = Math.sin((time * obj.floatSpeed) + obj.floatOffset) * obj.amplitude;
            
            // 3. Mouse influence (displacement pushing the elements)
            // Displacement scale increases if the cursor is closer
            const displaceX = -mouse.x * 20 * obj.interactFactor;
            const displaceY = mouse.y * 15 * obj.interactFactor;

            // Update mesh positions dynamically
            mesh.position.x = obj.originalX + displaceX;
            mesh.position.y = obj.originalY + bobbing + displaceY;
            mesh.position.z = obj.originalZ + (mouse.x * mouse.y * 8 * obj.interactFactor);
        });

        // Subtly pan camera slightly to mouse coordinates to create parallax backdrop
        camera.position.x += (-mouse.x * 10 - camera.position.x) * 0.03;
        camera.position.y += (mouse.y * 8 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    // Initialize on window load
    window.addEventListener('DOMContentLoaded', init);
})();
