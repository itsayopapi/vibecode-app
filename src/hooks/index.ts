import { useState, useEffect, useCallback } from 'react'
import type { Project, UserProfile } from '@/lib/supabase'

// ── useProjects ──────────────────────────────────────────
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetch_ = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/projects')
      const data = await res.json()
      if (res.ok) setProjects(data)
      else setError(data.error)
    } catch {
      setError('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetch_() }, [fetch_])

  const createProject = async (project: Partial<Project>) => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    })
    const data = await res.json()
    if (res.ok) {
      setProjects(p => [data, ...p])
      return { data, error: null }
    }
    return { data: null, error: data.error, upgrade: data.upgrade }
  }

  const updateProject = async (id: string, updates: Partial<Project>) => {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
    const data = await res.json()
    if (res.ok) setProjects(p => p.map(proj => proj.id === id ? data : proj))
    return res.ok
  }

  const deleteProject = async (id: string) => {
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    setProjects(p => p.filter(proj => proj.id !== id))
  }

  return { projects, loading, error, refetch: fetch_, createProject, updateProject, deleteProject }
}

// ── useUserProfile ───────────────────────────────────────
export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/user')
      .then(r => r.json())
      .then(data => setProfile(data))
      .finally(() => setLoading(false))
  }, [])

  const updateProfile = async (updates: Partial<UserProfile>) => {
    const res = await fetch('/api/user', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
    const data = await res.json()
    if (res.ok) setProfile(data)
    return res.ok
  }

  return { profile, loading, updateProfile }
}

// ── useAutoSave ──────────────────────────────────────────
export function useAutoSave(projectId: string | undefined, files: Record<string, string>, delay = 2000) {
  const [saving, setSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    if (!projectId) return
    const timer = setTimeout(async () => {
      setSaving(true)
      await fetch(`/api/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ files }),
      })
      setLastSaved(new Date())
      setSaving(false)
    }, delay)
    return () => clearTimeout(timer)
  }, [files, projectId, delay])

  return { saving, lastSaved }
}
