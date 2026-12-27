import { CountdownBlock } from "@/components/blocks/CountdownBlock";
import { CounterBlock } from "@/components/blocks/CounterBlock";
import { CoupleBlock } from "@/components/blocks/CoupleBlock";
import { EventsBlock } from "@/components/blocks/EventsBlock";
import { GalleryBlock } from "@/components/blocks/GalleryBlock";
import { GiftBlock } from "@/components/blocks/GiftBlock";
import { HeroBlock } from "@/components/blocks/HeroBlock";
import { LettersBlock } from "@/components/blocks/LettersBlock";
import { MapBlock } from "@/components/blocks/MapBlock";
import { MessageBlock } from "@/components/blocks/MessageBlock";
import { MusicBlock } from "@/components/blocks/MusicBlock";
import { QrBlock } from "@/components/blocks/QrBlock";
import { ShareBlock } from "@/components/blocks/ShareBlock";
import { StoryBlock } from "@/components/blocks/StoryBlock";
import { SurpriseBlock } from "@/components/blocks/SurpriseBlock";
import { TimelineBlock } from "@/components/blocks/TimelineBlock";
import { VideoBlock } from "@/components/blocks/VideoBlock";
import type { OccasionTheme } from "@/data/brand";
import type { SiteBlock, SiteMediaItem } from "@/lib/blocks/types";

export interface BlockRendererProps {
  blocks: readonly SiteBlock[];
  theme: OccasionTheme;
  mediaById?: Readonly<Record<string, SiteMediaItem>>;
  shareUrl?: string;
}

function assertNever(block: never): never {
  throw new Error(`Unsupported block type: ${JSON.stringify(block)}`);
}

export function BlockRenderer({
  blocks,
  theme,
  mediaById = {},
  shareUrl,
}: BlockRendererProps) {
  const orderedEnabled = [...blocks]
    .filter((block) => block.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col">
      {orderedEnabled.map((block, index) => {
        const key = `${block.type}-${block.order}-${index}`;

        switch (block.type) {
          case "hero":
            return (
              <HeroBlock
                key={key}
                data={block.data}
                theme={theme}
                mediaById={mediaById}
              />
            );
          case "couple":
            return <CoupleBlock key={key} data={block.data} theme={theme} />;
          case "countdown":
            return <CountdownBlock key={key} data={block.data} theme={theme} />;
          case "counter":
            return <CounterBlock key={key} data={block.data} theme={theme} />;
          case "message":
            return <MessageBlock key={key} data={block.data} theme={theme} />;
          case "gallery":
            return (
              <GalleryBlock
                key={key}
                data={block.data}
                theme={theme}
                mediaById={mediaById}
              />
            );
          case "story":
            return (
              <StoryBlock
                key={key}
                data={block.data}
                theme={theme}
                mediaById={mediaById}
              />
            );
          case "timeline":
            return <TimelineBlock key={key} data={block.data} theme={theme} />;
          case "events":
            return <EventsBlock key={key} data={block.data} theme={theme} />;
          case "map":
            return <MapBlock key={key} data={block.data} theme={theme} />;
          case "video":
            return (
              <VideoBlock
                key={key}
                data={block.data}
                theme={theme}
                mediaById={mediaById}
              />
            );
          case "music":
            return (
              <MusicBlock
                key={key}
                data={block.data}
                theme={theme}
                mediaById={mediaById}
              />
            );
          case "surprise":
            return <SurpriseBlock key={key} data={block.data} theme={theme} />;
          case "gift":
            return <GiftBlock key={key} data={block.data} theme={theme} />;
          case "letters":
            return <LettersBlock key={key} data={block.data} theme={theme} />;
          case "qr":
            return (
              <QrBlock
                key={key}
                data={block.data}
                theme={theme}
                shareUrl={shareUrl}
              />
            );
          case "share":
            return (
              <ShareBlock
                key={key}
                data={block.data}
                theme={theme}
                shareUrl={shareUrl}
              />
            );
          default:
            return assertNever(block);
        }
      })}
    </div>
  );
}
