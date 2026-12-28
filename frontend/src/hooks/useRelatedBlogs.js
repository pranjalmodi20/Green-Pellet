import usePublicData from './usePublicData';

const EMPTY = [];

export default function useRelatedBlogs(slug, limit = 3) {
  const path = slug && `/blogs/${encodeURIComponent(slug)}/related`;
  const { data, loading, error } = usePublicData(path, { params: { limit } });
  return {
    blogs: Array.isArray(data) ? data : EMPTY,
    loading,
    error: error && 'Failed to load related articles.',
  };
}
