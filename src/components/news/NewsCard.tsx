'use client';

import { ExternalLink, Languages } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTranslate } from '@/hooks/useTranslate';
import { timeAgo } from '@/lib/utils/format';
import type { NewsItem } from '@/lib/api/news';

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  const { translate, isTranslated, getTranslation, isLoading } = useTranslate();

  const displayTitle = isTranslated(item.id)
    ? getTranslation(item.id) || item.title
    : item.title;

  return (
    <div className="p-3 rounded-lg border border-border hover:bg-accent/30 transition-colors group">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium leading-snug hover:text-primary transition-colors line-clamp-2"
          >
            {displayTitle}
          </a>

          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs text-muted-foreground">{item.source}</span>
            <span className="text-xs text-muted-foreground">
              {timeAgo(item.publishedAt)}
            </span>
            {item.currencies?.map((c) => (
              <Badge key={c.code} variant="secondary" className="text-[10px] px-1.5 py-0">
                {c.code}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => translate(item.id, item.title)}
            disabled={isLoading(item.id)}
            title={isTranslated(item.id) ? '원본 보기' : '한국어로 번역'}
          >
            <Languages
              className={`h-3.5 w-3.5 ${
                isTranslated(item.id) ? 'text-primary' : ''
              } ${isLoading(item.id) ? 'animate-pulse' : ''}`}
            />
          </Button>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-7 w-7 rounded-md hover:bg-accent"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
