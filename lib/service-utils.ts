export const getServiceKey = (slug: string) => {
  const mapping: Record<string, string> = {
    'ejendomspleje': 'propertyCare',
    'havepleje': 'gardenPark',
    'flytning': 'moving',
    'ambassadeservice': 'diplomatic'
  };
  return mapping[slug] || null;
};
