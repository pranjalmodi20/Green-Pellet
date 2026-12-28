import { useEffect } from 'react';
import usePublicData from './usePublicData';

export default function useBlog(slug) {
  // The detail endpoint records a view on a visit. Revisit it in the background
  // while rendering any article already in memory.
  const { data: blog, loading, error } = usePublicData(
    slug && `/blogs/${encodeURIComponent(slug)}`,
    { maxAge: 0 },
  );

  useEffect(() => {
    if (!blog) return undefined;

    const previousTitle = document.title;
    const title = blog.seo?.metaTitle || blog.seoTitle || blog.title;
    const description = blog.seo?.metaDescription || blog.seoDescription || blog.excerpt || '';
    document.title = `${title} | Green Pellets India`;

    const tags = [
      ['name', 'description', description],
      ['property', 'og:title', blog.seo?.ogTitle || title],
      ['property', 'og:description', blog.seo?.ogDescription || description],
      ['property', 'og:image', blog.seo?.ogImage || blog.featuredImage || ''],
      ['property', 'og:type', 'article'],
    ];

    const restore = tags.map(([attribute, name, content]) => {
      const previous = document.head.querySelector(`meta[${attribute}="${name}"]`);
      const tag = previous ?? document.createElement('meta');
      const previousContent = tag.content;
      tag.setAttribute(attribute, name);
      tag.content = content;
      if (!previous) document.head.appendChild(tag);
      return () => { if (previous) tag.content = previousContent; else tag.remove(); };
    });

    return () => {
      document.title = previousTitle;
      restore.forEach(reset => reset());
    };
  }, [blog]);

  return {
    blog,
    loading,
    error: !blog && error && (error.response?.status === 404
      ? 'Article not found.'
      : 'Failed to load article. Please try again.'),
  };
}
