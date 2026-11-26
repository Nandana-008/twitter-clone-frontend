import { Button } from "../ui/button";

type TweetComposerProps = {
  tweetContent: string;
  setTweetContent: (value: string) => void;
  isPosting: boolean;
  handleCreateTweet: () => Promise<void>;
  isLiking: boolean;
};

function TweetComposer({
  tweetContent,
  setTweetContent,
  isPosting,
  handleCreateTweet,
  isLiking,
}: TweetComposerProps) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 mb-4">
      <textarea
        className="w-full min-h-24 resize-none outline-none"
        placeholder="What's happening"
        value={tweetContent}
        maxLength={280}
        onChange={(e) => setTweetContent(e.target.value)}
        disabled={isPosting}
      />
      <div className="flex items-center justify-between">
        <p>{tweetContent.length} / 280</p>
        <Button
          type="button"
          onClick={() => handleCreateTweet()}
          disabled={isPosting || tweetContent.trim() === "" || isLiking}
        >
          {isPosting ? "Posting..." : "Post"}
        </Button>
      </div>
    </div>
  );
}

export default TweetComposer;
