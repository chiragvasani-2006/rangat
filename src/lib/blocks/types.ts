export interface SiteMediaItem {
  id: string;
  kind: "image" | "video" | "audio";
  url: string;
  caption?: string;
  width?: number;
  height?: number;
  order: number;
}

export interface HeroBlockData {
  heading: string;
  subheading?: string;
  photoId?: string;
}

export interface CoupleBlockData {
  a: string;
  b: string;
  aboutA?: string;
  aboutB?: string;
}

export interface CountdownBlockData {
  target: string; // ISO string with +05:30
}

export interface CounterBlockData {
  since: string; // ISO string with +05:30
}

export interface MessageBlockData {
  title?: string;
  body: string;
}

export interface GalleryBlockData {
  mediaIds: string[];
}

export interface StoryChapter {
  title: string;
  body: string;
  photoId?: string;
}

export interface StoryBlockData {
  chapters: StoryChapter[];
}

export interface TimelineItem {
  date: string; // ISO string with +05:30
  title: string;
  body?: string;
}

export interface TimelineBlockData {
  items: TimelineItem[];
}

export interface EventItem {
  name: string;
  start: string; // ISO string with +05:30
  venue: string;
  address?: string;
  mapUrl?: string;
}

export interface EventsBlockData {
  items: EventItem[];
}

export interface MapBlockData {
  venue: string;
  address?: string;
  mapUrl: string;
}

export interface VideoBlockData {
  mediaIds: string[];
}

export interface MusicBlockData {
  mediaId: string;
  title?: string;
}

export interface SurpriseBlockData {
  buttonLabel: string;
  reveal: string;
}

export interface GiftBlockData {
  reveals: string[];
}

export interface LetterItem {
  title: string;
  body: string;
}

export interface LettersBlockData {
  items: LetterItem[];
}

export interface QrBlockData {
  label?: string;
}

export interface ShareBlockData {
  text: string;
}

interface BaseBlock<TType extends string, TData> {
  type: TType;
  enabled: boolean;
  order: number;
  data: TData;
}

export type HeroBlock = BaseBlock<"hero", HeroBlockData>;
export type CoupleBlock = BaseBlock<"couple", CoupleBlockData>;
export type CountdownBlock = BaseBlock<"countdown", CountdownBlockData>;
export type CounterBlock = BaseBlock<"counter", CounterBlockData>;
export type MessageBlock = BaseBlock<"message", MessageBlockData>;
export type GalleryBlock = BaseBlock<"gallery", GalleryBlockData>;
export type StoryBlock = BaseBlock<"story", StoryBlockData>;
export type TimelineBlock = BaseBlock<"timeline", TimelineBlockData>;
export type EventsBlock = BaseBlock<"events", EventsBlockData>;
export type MapBlock = BaseBlock<"map", MapBlockData>;
export type VideoBlock = BaseBlock<"video", VideoBlockData>;
export type MusicBlock = BaseBlock<"music", MusicBlockData>;
export type SurpriseBlock = BaseBlock<"surprise", SurpriseBlockData>;
export type GiftBlock = BaseBlock<"gift", GiftBlockData>;
export type LettersBlock = BaseBlock<"letters", LettersBlockData>;
export type QrBlock = BaseBlock<"qr", QrBlockData>;
export type ShareBlock = BaseBlock<"share", ShareBlockData>;

export type SiteBlock =
  | HeroBlock
  | CoupleBlock
  | CountdownBlock
  | CounterBlock
  | MessageBlock
  | GalleryBlock
  | StoryBlock
  | TimelineBlock
  | EventsBlock
  | MapBlock
  | VideoBlock
  | MusicBlock
  | SurpriseBlock
  | GiftBlock
  | LettersBlock
  | QrBlock
  | ShareBlock;

export type SiteBlockType = SiteBlock["type"];
