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
      <div className="toolbar">
        <button className="btn" onClick={() => navigate("/")}>
          ← Назад к списку
        </button>
      </div>

      {storyLoading && (
        <p className="status status--loading">Загружаем новость…</p>
      )}
      {storyError && <p className="error">{storyError}</p>}

      {!storyLoading && !storyError && story && (
        <div>
          <article className="story">
            <h1 className="story__title">{story.title}</h1>
            <div className="meta">
              <span className="meta__score">▲ {story.score}</span>
              <span>
                от <span className="meta__author">{story.by}</span>
              </span>
              <span>{formatDate(story.time)}</span>
              <span>💬 {story.descendants}</span>
            </div>
            {story.url && (
              <a
                className="story__link"
                href={story.url}
                target="_blank"
                rel="noreferrer"
              >
                Читать статью ↗
              </a>
            )}
          </article>

          <section>
            <div className="comments__header">
              <h2 className="comments__title">
                Комментарии ({story.descendants})
              </h2>
              <button
                className="btn"
                onClick={() => dispatch(fetchStory(Number(id)))}
              >
                ↻ Обновить комментарии
              </button>
            </div>
            {!story.kids?.length && (
              <p className="comments__empty">Комментариев пока нет</p>
            )}
            {commentsError && <p className="error">{commentsError}</p>}
            <ul className="comment-list">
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
            {commentsLoading && (
              <p className="status status--small status--loading">
                Загружаем комментарии…
              </p>
            )}
          </section>
        </div>
      )}
    </>
  );
};

export default StoryPage;
