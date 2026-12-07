'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api-client/client';
import { DataState, type DataStatus } from '../data-state/data-state';
import { RetroPanel } from '../retro-panel/retro-panel';

type Post = { id: string; caption?: string; created_at?: string; view_count?: number };

export function PostFeed() {
  const [status, setStatus] = useState<DataStatus>('loading');
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => { apiClient.listPosts().then((items) => { setPosts(items); setStatus(items.length ? 'ready' : 'empty'); }).catch(() => setStatus('error')); }, []);
  if (status !== 'ready') return <DataState status={status} />;
  return <div className="post-feed">{posts.map((post) => <RetroPanel key={post.id}><p>{post.caption}</p><small>Post dari data lokal WIB</small></RetroPanel>)}</div>;
}
