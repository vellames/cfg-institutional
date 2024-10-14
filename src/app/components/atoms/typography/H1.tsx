import React from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
}

export default function H1({
  children,
  className,
}: Props) {
  return (
    <>
      <h1 className={`text-[1.5em] xl:text-4xl font-bold ${className}`}>
        {children}
      </h1>
    </>
  );
}