import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchStories } from "../store/storiesSlice";
import StoryItem from "../components/StoryItem";

const MainPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const { stories, loading, error } = useAppSelector((state) => state.stories);

  useEffect(() => {
    if (stories.length === 0) dispatch(fetchStories());
  }, [dispatch, stories.length]);

  return (
    <>
      <div className="toolbar">
        <h1 className="toolbar__title">Свежие новости</h1>
        <button
          className="btn btn--primary"
          onClick={() => dispatch(fetchStories())}
          disabled={loading}
        >
          ↻ Обновить
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="status status--loading">Загружаем новости…</p>
      ) : (
        <ul className="story-list">
          {stories.map((item) => (
            <li key={item.id} className="story-list__item">
              <StoryItem story={item} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default MainPage;
