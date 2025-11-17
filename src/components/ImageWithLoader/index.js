import React, { useState } from 'react';
import Loader from '../Loader';
import { urlFor } from '../../methods/Sanity';

export default function ImageWithLoader({
  isSanity,
  sanityImage,
  src,
  alt,
  className = '',
  frameTopPercent = 0.08,
  frameBottomPercent = 0.2,
  frameSidePercent = 0.04
}) {
  const [loaded, setLoaded] = useState(false);

  const finalSrc = isSanity && sanityImage
    ? (() => {
        const ref = sanityImage?.asset?._ref;
        const match = ref?.match(/-(\d+)x(\d+)-/);
        if (!match) return urlFor(sanityImage).url();

        const width = parseInt(match[1], 10);
        const height = parseInt(match[2], 10);

        const frameX = Math.round(width * frameSidePercent);
        const frameTop = Math.round(height * frameTopPercent);
        const frameBottom = Math.round(height * frameBottomPercent);

        const newWidth = width - frameX * 2;
        const newHeight = height - frameTop - frameBottom;

        return urlFor(sanityImage)
          .rect(frameX, frameTop, newWidth, newHeight)
          .url();
      })()
    : src;

  if (!finalSrc) return null;

  return (
    <>
      {!loaded && <Loader />}
      <img
        src={finalSrc}
        alt={alt}
        className={className}
        onLoad={() => setTimeout(() => setLoaded(true), 600)}
        onError={() => setLoaded(true)}
        style={{
          transition: '0.6s ease-out',
          opacity: loaded ? 1 : 0
        }}
      />
    </>
  );
}