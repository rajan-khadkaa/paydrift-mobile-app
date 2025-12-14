const sortStrAsc = (data: string[]): string[] => {
  if (!data.length) return [];
  //here it is spread as if not then it will update the origianl data as it is reference of original data onmemory
  return [...data].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase())
  );
};

const sortNumDes = (data: number[]): number[] => {
  if (!data.length) return [];
  return [...data].sort((a, b) => b - a);
};

export { sortNumDes, sortStrAsc };
