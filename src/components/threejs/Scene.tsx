import React, { useMemo } from 'react';
import { useFBX } from '@react-three/drei';

const Scene = () => {
	const fbx = useFBX('/Nigiri.fbx');

	return <primitive object={fbx} scale={0.6} />;
};

export default Scene;
