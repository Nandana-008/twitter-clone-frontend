import type { Tweet } from "@/types/tweet";
import { Heart } from "lucide-react";

type TweetCardProps = {
  tweet: Tweet;
  isLikeDisabled: boolean;
  handleLike: (tweet: Tweet) => Promise<void>;
};

function TweetCard({ tweet, isLikeDisabled, handleLike }: TweetCardProps) {
  return (
    <li className="p-4 border rounded-lg">
      <div className="flex items-center gap-2">
        <p className="font-semibold text-base">{tweet.author.displayName}</p>
        <p className="text-sm text-gray-500">@{tweet.author.username}</p>
      </div>
      <p className="mt-2">{tweet.content}</p>
      <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            handleLike(tweet);
          }}
          disabled={isLikeDisabled}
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
  );
}

export default TweetCard;
