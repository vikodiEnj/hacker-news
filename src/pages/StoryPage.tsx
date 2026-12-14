import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { useEffect } from "react";
import { fetchStory } from "../store/storySlice";
import { formatDate } from "../utils/formatDate";
import { fetchComments } from "../store/commentsSlice";
import CommentItem from "../components/CommentItem";

const StoryPage = (): React.JSX.Element => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const {
    story,
    loading: storyLoading,
    error: storyError,
  } = useAppSelector((state) => state.story);
  const {
    comments,
    loading: commentsLoading,
    error: commentsError,
  } = useAppSelector((state) => state.comments);
  useEffect(() => {
    dispatch(fetchStory(Number(id)));
  }, [dispatch, id]);

  useEffect(() => {
    if (story?.kids) {
      dispatch(fetchComments(story.kids));
    }
  }, [dispatch, story]);

  return (
    <>
      {storyLoading && "Загрузка..."}
      {storyError && <p>{storyError}</p>}

      {!storyLoading && !storyError && story && (
        <div>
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
          <ul>
            {story.kids?.map((id) => {
              const comment = comments[id];
              if (!comment) return null;
              return (
                <li key={id}>
                  <CommentItem comment={comment} />
                </li>
              );
            })}
          </ul>
          <button onClick={() => dispatch(fetchStory(Number(id)))}>
            Обновить комментарии
          </button>
          {commentsLoading && "Загрузка комментариев..."}
          {commentsError && <p>{commentsError}</p>}
        </div>
      )}

      <button onClick={() => navigate("/")}>Назад к списку</button>
    </>
  );
};

export default StoryPage;
