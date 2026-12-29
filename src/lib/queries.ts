import { queryOptions } from "@tanstack/react-query";
import { getPageByPath, listPosts } from "./content.functions";

export const postsQuery = (page: number, limit: number) =>
  queryOptions({ queryKey: ["posts", page, limit], queryFn: () => listPosts({ data: { page, limit } }) });

export const pageQuery = (path: string) =>
  queryOptions({ queryKey: ["page", path], queryFn: () => getPageByPath({ data: { path } }) });
