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
      <button onClick={() => dispatch(fetchStories())}>Обновить</button>
      {error && <p>{error}</p>}
      {loading ? (
        "Загрузка..."
      ) : (
        <ul>
          {stories.map((item) => (
            <li key={item.id}>
              <StoryItem story={item} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default MainPage;
