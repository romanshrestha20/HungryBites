import Experience from '../experience/engine/Experience';
import type { ExperienceProps } from '../experience/engine/types';
import { scenes } from '../experience/scenes/registry';

export default function SceneLayer(props: Omit<ExperienceProps, 'scenes'>) {
  return <Experience {...props} scenes={scenes} />;
}
