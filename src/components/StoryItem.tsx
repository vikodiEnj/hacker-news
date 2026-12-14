import type { Story } from "../types/types";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

type StoryItemProps = {
  story: Story;
};

const StoryItem = ({ story }: StoryItemProps): React.JSX.Element => {
  return (
    <div className="story-item">
      <Link to={`/item/${story.id}`} className="story-item__title">
        {story.title}
      </Link>
      <div className="meta">
        <span className="meta__score">▲ {story.score}</span>
        <span>
          от <span className="meta__author">{story.by}</span>
        </span>
        <span>{formatDate(story.time)}</span>
      </div>
    </div>
  );
};

export default StoryItem;
