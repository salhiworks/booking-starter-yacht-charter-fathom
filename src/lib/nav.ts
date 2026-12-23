/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#courses', label: 'Courses' },
  { href: '#boat', label: 'The boat' },
  { href: '#services', label: 'Prices' },
  { href: '#sunset', label: 'Sunset', header: false },
  { href: '#aboard', label: 'What to bring' },
  { href: '#weather', label: 'Weather', header: false },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'The dock' },
];
