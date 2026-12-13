import type { Story, StoryComment } from "../types/types";

const BASE_URL = "https://hacker-news.firebaseio.com/v0";

export const getNewStoryIds = async (): Promise<number[]> => {
  const response = await fetch(`${BASE_URL}/newstories.json`);
  if (!response.ok) {
    throw new Error("Не удалось загрузить список новостей");
  }
  return response.json();
};
// => получаю массив Id-шек новостей

export const getStoryOrComment = async <T extends Story | StoryComment>(
  id: number,
): Promise<T | null> => {
  const response = await fetch(`${BASE_URL}/item/${id}.json`);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить item ${id}`);
  }
  return response.json();
};
// => получаю один item по id. Новость и коммент лежат по одному
//    адресу, поэтому функция одна
