import { useState, useEffect, useRef } from "react";
import { getTweets, likeTweet, unlikeTweet } from "@/services/tweetService";
import type { Tweet } from "@/types/tweet";
import { Heart } from "lucide-react";

function HomePage() {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiking, setIsLiking] = useState<boolean>(false);
  const isLikingRef = useRef<boolean>(false);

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
    if (isLikingRef.current) {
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

  if (isLoading) return <p>Loading tweets...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="max-w-2xl mx-auto px-4">
      <p>Number of tweets : {tweets.length}</p>
      {tweets.length === 0 ? (
        <p>There are no tweets yet</p>
      ) : (
        <ul className="space-y-4">
          {tweets.map((tweet) => (
            <li key={tweet.id} className="p-4 border rounded-lg">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-base">
                  {tweet.author.displayName}
                </p>
                <p className="text-sm text-gray-500">
                  @{tweet.author.username}
                </p>
              </div>
              <p className="mt-2">{tweet.content}</p>
              <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleLike(tweet);
                  }}
                  disabled={isLiking}
                  aria-label={tweet.isLiked ? "Unlike tweet" : "Like tweet"}
                >
                  <Heart
                    className={`w-4 h-4 ${tweet.isLiked ? "text-red-500 fill-red-500" : "text-gray-500"}`}
                  />
                </button>
                {tweet.totalLikes} Likes
              </p>
              <p className="text-sm text-gray-500">
                {new Date(tweet.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HomePage;
