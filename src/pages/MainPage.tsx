import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchStories } from "../store/storiesSlice";
import StoryItem from "../components/StoryItem";
import { Alert, Button, Flex, Spin, Typography } from "antd";
import { ReloadOutlined } from "@ant-design/icons";

const MainPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const { stories, loading, error } = useAppSelector((state) => state.stories);

  useEffect(() => {
    if (stories.length === 0) dispatch(fetchStories());
  }, [dispatch, stories.length]);

  return (
    <>
      <Flex justify="space-between" align="center" gap={12} wrap>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Свежие новости
        </Typography.Title>
        <Button
          type="primary"
          icon={<ReloadOutlined />}
          loading={loading}
          onClick={() => dispatch(fetchStories())}
        >
          Обновить
        </Button>
      </Flex>
      {error && (
        <Alert type="error" showIcon title={error} style={{ marginTop: 16 }} />
      )}
      {loading ? (
        <Flex justify="center" style={{ padding: 48 }}>
          <Spin size="large" />
        </Flex>
      ) : (
        <Flex
          component="ul"
          vertical
          gap={8}
          style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}
        >
          {stories.map((item) => (
            <li key={item.id}>
              <StoryItem story={item} />
            </li>
          ))}
        </Flex>
      )}
    </>
  );
};

export default MainPage;
