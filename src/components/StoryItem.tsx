import type { Story } from "../types/types";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

type StoryItemProps = {
  story: Story;
};

const StoryItem = ({ story }: StoryItemProps): React.JSX.Element => {
  return (
    <>
      <Link to={`/item/${story.id}`}>{story.title}</Link>
      <div> {story.score} </div>
      <div> {story.by} </div>
      <div> {formatDate(story.time)} </div>
    </>
  );
};

export default StoryItem;
