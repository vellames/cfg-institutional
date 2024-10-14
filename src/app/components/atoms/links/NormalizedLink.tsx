import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ReactNode, Suspense } from 'react';

type Props = {
  children: ReactNode;
  additionalParams?: Record<string, string | string[]>;
  baseUrl?: string;
};

function NormalizedLinkComponent({
  children,
  additionalParams = {},
  baseUrl = 'https://app.codeforgiants.com/br/signup'
}: Props) {
  const searchParams = useSearchParams();
  const queryParams = new URLSearchParams();

  // Add current query params from the URL
  searchParams.forEach((value, key) => {
    queryParams.set(key, value);
  });

  // Add additional query params
  Object.entries(additionalParams).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(val => queryParams.append(key, val));
    } else {
      queryParams.set(key, value); // Using 'set' to avoid duplication
    }
  });

  return (
    <Link href={`${baseUrl}?redirectedby=cfg&${queryParams.toString()}`} target="_blank">
      {children}
    </Link>
  );
}

export default function NormalizedLink(props: Props) {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <NormalizedLinkComponent {...props} />
    </Suspense>
  );
}
