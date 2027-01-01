import { useState } from 'react';
import { Icon } from '../ui/Icon';
import styles from './photo.module.css';

export interface PhotoAsset {
  src: string;
  width: number;
  height: number;
  variants?: readonly { src: string; width: number }[];
  alt: string;
  position?: string;
}

export function Photo({ asset, sizes, priority = false, onSettled, className = '' }: {
  asset?: PhotoAsset;
  sizes: string;
  priority?: boolean;
  onSettled?: () => void;
  className?: string;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  if (!asset || asset.src === failedSource) return <div data-photo-placeholder className={`${styles.placeholder} ${className}`}>
    <Icon name="spark" /><span>Photo unavailable</span>
  </div>;

  return <img className={`${styles.photo} ${className}`}
    src={asset.src}
    srcSet={asset.variants?.map(({ src, width }) => `${src} ${width}w`).join(', ')}
    sizes={sizes}
    alt={asset.alt}
    width={asset.width}
    height={asset.height}
    style={{ objectPosition: asset.position }}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    onLoad={onSettled}
    onError={() => { setFailedSource(asset.src); onSettled?.(); }}
  />;
}
