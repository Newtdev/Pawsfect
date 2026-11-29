import {useEffect, useRef, useState} from 'react';
import {Dimensions} from 'react-native';

const useOrientation = () => {
  const eventRef = useRef({});
  const [orientationResult, setOrientationResult] = useState<{
    [x: string]: number;
  }>({
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  });

  useEffect(() => {
    const onOrientationChange = (result: any) => {
      setOrientationResult(result?.screen);
    };
    eventRef.current = Dimensions.addEventListener(
      'change',
      onOrientationChange,
    );
    return () => eventRef.current.remove();
  }, [orientationResult]);

  return {
    ...orientationResult,
    isPortrait: orientationResult?.height > orientationResult?.width || true,
    width: orientationResult?.width,
    height: orientationResult?.height,
  };
};

export default useOrientation;
