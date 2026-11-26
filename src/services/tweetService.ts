import api from "@/lib/api";
import type { GetTweetsResponse } from "@/types/tweet";

export const getTweets = async () => {
  const response = await api.get<GetTweetsResponse>("/tweets");
  return response.data;
};

export const likeTweet = async (tweetId: string) => {
  const response = await api.post(`/tweets/${tweetId}/like`);
  return response.data;
};

export const unlikeTweet = async (tweetId: string) => {
  const response = await api.delete(`/tweets/${tweetId}/like`);
  return response.data;
};

export const createTweet = async (content: string) => {
  const response = await api.post(`/tweets`, {content});
  return response.data;
};
