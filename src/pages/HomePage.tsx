import { useState, useEffect, useRef } from "react";
import {
  getTweets,
  likeTweet,
  unlikeTweet,
  createTweet,
} from "@/services/tweetService";
import type { Tweet } from "@/types/tweet";
import TweetComposer from "@/components/tweet/TweetComposer";
import TweetCard from "@/components/tweet/TweetCard";

function HomePage() {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiking, setIsLiking] = useState<boolean>(false);
  const [tweetContent, setTweetContent] = useState<string>("");
  const [isPosting, setIsPosting] = useState<boolean>(false);
  const isLikingRef = useRef<boolean>(false);
  const isPostingRef = useRef<boolean>(false);

  useEffect(() => {
    let ignore = false;
    const fetchTweets = async () => {
      try {
        const response = await getTweets();
        if (!ignore) {
          setTweets(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch tweets", error);
        if (!ignore) {
          setError("Failed to load tweets");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchTweets();
    return () => {
      ignore = true;
    };
  }, []);

  const handleLike = async (tweet: Tweet) => {
    if (isLikingRef.current || isPostingRef.current) {
      return;
    }
    isLikingRef.current = true;

    try {
      setIsLiking(true);

      if (tweet.isLiked) {
        await unlikeTweet(tweet.id);
      } else {
        await likeTweet(tweet.id);
      }

      setTweets((previousTweets) =>
        previousTweets.map((currentTweet) => {
          if (currentTweet.id === tweet.id) {
            return {
              ...currentTweet,
              isLiked: !currentTweet.isLiked,
              totalLikes: currentTweet.isLiked
                ? currentTweet.totalLikes - 1
                : currentTweet.totalLikes + 1,
            };
          }

          return currentTweet;
        }),
      );
    } catch (error) {
      console.error("Failed to update like:", error);
    } finally {
      setIsLiking(false);
      isLikingRef.current = false;
    }
  };

  const handleCreateTweet = async () => {
    if (
      isPostingRef.current ||
      tweetContent.trim() === "" ||
      isLikingRef.current
    ) {
      return;
    }
    isPostingRef.current = true;

    try {
      setIsPosting(true);
      await createTweet(tweetContent);
      setTweetContent("");
      try {
        const updatedTweetsResponse = await getTweets();
        setTweets(updatedTweetsResponse.data);
      } catch (error) {
        console.error(
          "Tweet created successfully, but failed to refresh timeline",
          error,
        );
      }
    } catch (error) {
      console.error("Failed to create tweet", error);
    } finally {
      setIsPosting(false);
      isPostingRef.current = false;
    }
  };

  if (isLoading) return <p>Loading tweets...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="max-w-2xl mx-auto px-4">
      <TweetComposer
        tweetContent={tweetContent}
        setTweetContent={setTweetContent}
        isPosting={isPosting}
        handleCreateTweet={handleCreateTweet}
        isLiking={isLiking}
      />

      <p>Number of tweets : {tweets.length}</p>

      {tweets.length === 0 ? (
        <p>There are no tweets yet</p>
      ) : (
        <ul className="space-y-4">
          {tweets.map((tweet) => (
            <TweetCard
              key={tweet.id}
              tweet={tweet}
              isLikeDisabled={isLiking || isPosting}
              handleLike={handleLike}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default HomePage;
