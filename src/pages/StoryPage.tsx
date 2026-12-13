import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { useEffect } from "react";
import { fetchStory } from "../store/storySlice";
import { formatDate } from "../utils/formatDate";

const StoryPage = (): React.JSX.Element => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { story, loading, error } = useAppSelector((state) => state.story);
  useEffect(() => {
    dispatch(fetchStory(Number(id)));
  }, [dispatch, id]);

  return (
    <>
      {loading && "Загрузка..."}
      {error && <p>{error}</p>}

      {!loading && !error && story && (
        <div>
          <div>{story.title}</div>
          {story.url && (
            <a href={story.url} target="_blank" rel="noreferrer">
              Ссылка на статью
            </a>
          )}
          <div>{formatDate(story.time)}</div>
          <div>{story.by}</div>
          <div>{story.descendants}</div>
        </div>
      )}

      <button onClick={() => navigate("/")}>Назад к списку</button>
    </>
  );
};

export default StoryPage;
