type IconProps = { className?: string };

export function Arrow({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Phone({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m4.5 2.7 2.8-.4c.8-.1 1.5.3 1.8 1l1.4 3.6c.3.7.1 1.4-.4 2l-1.6 1.6a16 16 0 0 0 5 5l1.6-1.6a1.8 1.8 0 0 1 2-.4l3.6 1.4c.7.3 1.1 1 1 1.8l-.4 2.8a2.6 2.6 0 0 1-2.8 2.1C10 20.5 3.5 14 2.4 5.5a2.6 2.6 0 0 1 2.1-2.8Z" />
    </svg>
  );
}

export function WhatsApp({ className = "size-[22px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" d="M12 1a10.96 10.96 0 0 0-9.49 16.45L1 23l5.7-1.48A10.99 10.99 0 1 0 12 1Zm0 1.87a9.12 9.12 0 1 1-4.72 16.92l-.33-.2-3.31.87.9-3.22-.23-.36A9.12 9.12 0 0 1 12 2.87Z" />
      <path d="M8.12 6.9c-.22 0-.57.09-.87.42-.3.33-1.14 1.1-1.14 2.68 0 1.6 1.16 3.12 1.32 3.34.16.21 2.24 3.43 5.45 4.64 2.65.99 3.19.79 3.77.73.58-.05 1.86-.75 2.12-1.49.27-.74.27-1.37.19-1.5-.08-.14-.3-.22-.61-.38l-2.25-1.07c-.3-.11-.51-.17-.73.16-.21.31-.82 1.05-1 1.26-.2.21-.38.24-.7.08a8.95 8.95 0 0 1-2.59-1.6 9.1 9.1 0 0 1-1.79-2.2c-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.55.16-.19.21-.33.32-.54.1-.21.05-.4-.03-.56l-.98-2.36c-.22-.52-.46-.43-.65-.44l-.45.03Z" transform="translate(.7 .1) scale(.92)" />
    </svg>
  );
}

export function Stripes() {
  return (
    <svg aria-hidden="true" className="h-[15px] w-[29px] shrink-0 text-accent" viewBox="0 0 29 15" fill="currentColor">
      <path d="M6 0h5L5 15H0zm9 0h5l-6 15H9zm9 0h5l-6 15h-5z" />
    </svg>
  );
}
