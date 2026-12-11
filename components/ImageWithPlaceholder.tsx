import React, { memo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ImageWithPlaceholderProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  placeholderClassName?: string;
  wrapperClassName?: string;
}

const ImageWithPlaceholder: React.FC<ImageWithPlaceholderProps> = ({
  src,
  alt,
  className,
  placeholderClassName,
  wrapperClassName,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const imageSrc = src || '';

  return (
    <div className={`relative overflow-hidden ${wrapperClassName || ''}`}>
    {!isLoaded && (
      <Skeleton
      className={`absolute inset-0 ${placeholderClassName || ''}`}
      />
    )}
    <img
    src={imageSrc}
    alt={alt}
    className={`${className || ''} transition-opacity duration-500 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
    onLoad={() => setIsLoaded(true)}
    onError={() => setIsLoaded(true)} // Stop loader on error
    loading="lazy"
    {...props}
    />
    </div>
  );
};

export default memo(ImageWithPlaceholder);
