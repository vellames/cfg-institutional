import React from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
}

export default function H2({
  children,
  className
}: Props) {
  return (
    <>
      <h1 className={`text-3xl ${className}`}>
        {children}
      </h1>
    </>
  );
}