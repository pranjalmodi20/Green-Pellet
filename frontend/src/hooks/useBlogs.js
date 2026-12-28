import { useState } from 'react';
import usePublicData from './usePublicData';

const EMPTY = [];

export default function useBlogs({ category = '', search = '', tag = '', pageSize = 9 } = {}) {
  const filters = JSON.stringify([category, search, tag, pageSize]);
  const [pagination, setPagination] = useState({ filters, page: 1 });
  const requestedPage = pagination.filters === filters ? pagination.page : 1;
  const params = { page: requestedPage, pageSize };
  if (category) params.category = category;
  if (search) params.search = search;
  if (tag) params.tag = tag;

  const { data, loading, error } = usePublicData('/blogs', { params });
  const blogs = data?.blogs ?? (Array.isArray(data) ? data : EMPTY);
  const page = data?.page ?? requestedPage;
  const pages = data?.pages ?? (blogs.length ? 1 : 0);
  const goToPage = next => setPagination({ filters, page: next });

  return {
    blogs,
    total: data?.total ?? blogs.length,
    page,
    pages,
    loading,
    error: error && 'Failed to load articles.',
    goToPage,
    nextPage: () => { if (page < pages) goToPage(page + 1); },
    prevPage: () => { if (page > 1) goToPage(page - 1); },
  };
}
