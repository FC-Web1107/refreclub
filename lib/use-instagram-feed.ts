"use client";

import { useEffect, useMemo, useState } from "react";

/*
  Instagram 連携用カスタムフック
  - 案件ごとに DEFAULT_INSTAGRAM_API_URL を設定する（コンポーネント側から apiUrl で上書きも可能）
  - 初期値は空。空の間は取得を行わず、投稿 0 件として扱う
  - 同じ URL への重複リクエストを防ぎ、取得結果を一定時間キャッシュする
*/

// TODO: 案件ごとに Instagram 連携 API の URL を設定する（例："https://〜/api/external/instagram/案件のID"）
const DEFAULT_INSTAGRAM_API_URL = "";

const FEED_CACHE_TTL_MS = 5 * 60 * 1000;
const feedCache = new Map<string, { posts: InstagramPost[]; expiresAt: number }>();
const feedRequests = new Map<string, Promise<InstagramPost[]>>();

export type InstagramPost = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  permalink: string;
  thumbnail_url?: string;
  timestamp: string;
  caption?: string;
};

export type UseInstagramFeedOptions = {
  /** 取得先 API。未指定の場合は DEFAULT_INSTAGRAM_API_URL を使う */
  apiUrl?: string;
  /** キャプションに含まれるタグで絞り込む（大文字小文字は区別しない） */
  tags?: string[];
  /** 表示する最大件数 */
  limit?: number;
};

type InstagramApiResponse = {
  data?: InstagramPost[];
};

function normalizeTags(tags: string[] = []) {
  return tags.filter(Boolean).map((tag) => tag.toLowerCase());
}

async function loadInstagramPosts(apiUrl: string, tagsKey: string) {
  const cacheKey = `${apiUrl}|${tagsKey}`;
  const cached = feedCache.get(cacheKey);

  // キャッシュが有効なら即座に返す
  if (cached && cached.expiresAt > Date.now()) {
    return cached.posts;
  }

  // 同じリクエストが進行中なら、その Promise を共有する（重複リクエスト防止）
  const pending = feedRequests.get(cacheKey);
  if (pending) return pending;

  const request = fetch(apiUrl, { headers: { Accept: "application/json" } })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch Instagram data");
      }

      const data = (await response.json()) as InstagramApiResponse;
      let fetchedPosts: InstagramPost[] = Array.isArray(data.data) ? data.data : [];
      const validTags = tagsKey ? tagsKey.split(",") : [];

      // タグによる絞り込み
      if (validTags.length > 0) {
        fetchedPosts = fetchedPosts.filter((post) => {
          if (!post.caption) return false;
          const lowerCaption = post.caption.toLowerCase();
          return validTags.some((tag) => lowerCaption.includes(tag));
        });
      }

      feedCache.set(cacheKey, {
        posts: fetchedPosts,
        expiresAt: Date.now() + FEED_CACHE_TTL_MS,
      });

      return fetchedPosts;
    })
    .finally(() => {
      feedRequests.delete(cacheKey);
    });

  feedRequests.set(cacheKey, request);
  return request;
}

export function useInstagramFeed({
  apiUrl = DEFAULT_INSTAGRAM_API_URL,
  tags = [],
  limit = 10,
}: UseInstagramFeedOptions = {}) {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tagsKey = useMemo(() => normalizeTags(tags).join(","), [tags]);

  useEffect(() => {
    let ignore = false;

    async function fetchInstagramInfo() {
      // API URL が未設定の場合は取得処理をスキップする
      if (!apiUrl) {
        if (!ignore) setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const fetchedPosts = await loadInstagramPosts(apiUrl, tagsKey);
        if (!ignore) setPosts(fetchedPosts.slice(0, limit));
      } catch (err) {
        const message = err instanceof Error ? err.message : "An unexpected error occurred";
        if (!ignore) setError(message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchInstagramInfo();

    // アンマウント後の状態更新を防ぐ
    return () => {
      ignore = true;
    };
  }, [apiUrl, tagsKey, limit]);

  return { posts, loading, error };
}
