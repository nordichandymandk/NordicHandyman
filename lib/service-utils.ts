export const getServiceKey = (slug: string) => {
  const mapping: Record<string, string> = {
    'ejendomspleje': 'ejendomspleje',
    'havepleje': 'havepleje',
    'flytning': 'flytning',
    'ambassadeservice': 'ambassadeservice'
  };
  return mapping[slug] || null;
};
