import { useEffect, useState } from 'react'
import { supabase, type Collection } from '@/lib/supabase'
import { STORE_ID } from '@/lib/config'

/**
 * Hook for fetching and managing collections
 */
export const useCollections = () => {
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    fetchCollections()
  }, [])

  const fetchCollections = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .eq('status', 'active')
        .eq('store_id', STORE_ID)
        .order('created_at', { ascending: false })

      if (error) throw error

      setCollections(data || [])
      setError(null)
    } catch (err) {
      console.error('Error fetching collections:', err)
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  return {
    collections,
    loading,
    error,
    hasCollections: collections.length > 0,
    refetch: fetchCollections
  }
}