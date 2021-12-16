import { Environment, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import Scene from './components/threejs/Scene';
import Loader from './components/threejs/Loader';

function App() {
	return (
		<div className="App">
			<header></header>
			<main>
				<div className="flex h-screen w-screen">
					<Canvas>
						<Suspense fallback={<Loader />}>
							{/* Lights */}
							<ambientLight intensity={0.1} />
							<directionalLight />

							{/* Scene and controls */}
							<Scene />
							<OrbitControls />

							{/* Background */}
							<Environment preset="city" background />
						</Suspense>
					</Canvas>
				</div>
			</main>
		</div>
	);
}

export default App;
