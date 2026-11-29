import type {
  MicroCMSContentId,
  MicroCMSDate,
  MicroCMSImage,
} from "microcms-js-sdk";

export type Blog = {
  title: string;
  description?: string;
  image?: MicroCMSImage;
  category: Category;
  tags: Tag[];
  content: string;
} & MicroCMSContentId & MicroCMSDate;

export type Category = {
  id: string;
  name: string;
};

export type Tag = {
  id: string;
  name: string;
};