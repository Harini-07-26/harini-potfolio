'use client';
import React, { FC } from 'react';
import '../../app/globals.css';

interface ILoaderProps {
  isLoading?: boolean;
}

const CustomLoader: FC<ILoaderProps> = ({ isLoading }) => {
  if (isLoading) return null;
  return <div className="loader" role="status" aria-label="Loading" />;
};

export default CustomLoader;
