import usePublicData from './usePublicData';

const EMPTY = [];

export default function useBlogCategories() {
  const { data, loading, error } = usePublicData('/blogs/categories');
  return {
    categories: Array.isArray(data) ? data : EMPTY,
    loading,
    error: error && 'Failed to load categories.',
  };
}
