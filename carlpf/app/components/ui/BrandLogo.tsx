import NextImage from 'next/image';

export default function BrandLogo({
  issuer,
  size = 'md',
}: {
  issuer: string;
  size?: 'sm' | 'md';
}) {
  const iconSize = size === 'sm' ? 24 : 48;
  const iconClass = size === 'sm' ? 'h-6 w-6' : 'h-12 w-12';

  if (issuer === 'Anthropic') {
    return (
      <NextImage
        src="/certs/anthropic-logo-png_seeklogo-489572.png"
        alt="Anthropic"
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />
    );
  }

  if (issuer === 'DataCamp') {
    return (
      <NextImage
        src="/certs/datacamp-1668953052-logotic-tmpl.jpg"
        alt="DataCamp"
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />
    );
  }

  if (issuer === 'Google') {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    );
  }

  if (issuer === 'Microsoft') {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="1" y="1" width="10" height="10" fill="#F25022" />
        <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
        <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
        <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
      </svg>
    );
  }

  if (issuer === 'Oracle') {
    return (
      <NextImage
        src="/certs/oracle.png"
        alt="Oracle"
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />
    );
  }

  if (issuer === 'Appkademiya') {
    return (
      <NextImage
        src="/certs/ccp.png"
        alt="Appkademiya"
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />
    );
  }

  if (issuer === 'Cisco Networking Academy') {
    return (
      <span className={`inline-flex items-center font-bold lowercase tracking-tight text-[#049FD9] ${size === 'sm' ? 'text-sm' : 'text-xl'}`}>
        cisco
      </span>
    );
  }

  return (
    <span className={`font-mono uppercase tracking-widest text-faint-foreground ${size === 'sm' ? 'text-[9px]' : 'text-sm'}`}>
      {issuer}
    </span>
  );
}
