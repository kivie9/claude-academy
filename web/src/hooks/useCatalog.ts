import { useEffect, useState } from 'react';
import { fetchCatalog, getCachedCatalog } from '../lib/data';
import type { CatalogData } from '../types/academy';

export interface UseCatalogResult {
  catalog: CatalogData | null;
  error: string;
  loading: boolean;
}

export function useCatalog(): UseCatalogResult {
  const [catalog, setCatalog] = useState<CatalogData | null>(() => getCachedCatalog());
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(() => !getCachedCatalog());

  useEffect(() => {
    let cancelled = false;
    const cached = getCachedCatalog();
    if (cached) {
      setCatalog(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }

    fetchCatalog()
      .then((data) => {
        if (!cancelled) {
          setCatalog(data);
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Không tải được danh mục khóa học.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { catalog, error, loading };
}
