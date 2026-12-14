import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { useEffect } from "react";
import { fetchStory } from "../store/storySlice";
import { formatDate } from "../utils/formatDate";
import { fetchComments } from "../store/commentsSlice";
import CommentItem from "../components/CommentItem";
import { Alert, Button, Card, Empty, Flex, Spin, Tag, Typography } from "antd";
import {
  ArrowLeftOutlined,
  ClockCircleOutlined,
  CommentOutlined,
  ExportOutlined,
  ReloadOutlined,
  UserOutlined,
} from "@ant-design/icons";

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
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate("/")}>
        Назад к списку
      </Button>

      {storyLoading && (
        <Flex justify="center" style={{ padding: 48 }}>
          <Spin size="large" />
        </Flex>
      )}
      {storyError && (
        <Alert
          type="error"
          showIcon
          title={storyError}
          style={{ marginTop: 16 }}
        />
      )}

      {!storyLoading && !storyError && story && (
        <>
          <Card style={{ marginTop: 16 }}>
            <Typography.Title level={3} style={{ marginTop: 0 }}>
              {story.title}
            </Typography.Title>
            <Flex align="center" gap={12} wrap>
              <Tag color="orange" variant="filled" style={{ margin: 0 }}>
                ▲ {story.score}
              </Tag>
              <Typography.Text type="secondary">
                <UserOutlined /> {story.by}
              </Typography.Text>
              <Typography.Text type="secondary">
                <ClockCircleOutlined /> {formatDate(story.time)}
              </Typography.Text>
              <Typography.Text type="secondary">
                <CommentOutlined /> {story.descendants}
              </Typography.Text>
            </Flex>
            {story.url && (
              <Button
                type="primary"
                ghost
                icon={<ExportOutlined />}
                href={story.url}
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: 16 }}
              >
                Читать статью
              </Button>
            )}
          </Card>

          <Flex
            justify="space-between"
            align="center"
            gap={12}
            wrap
            style={{ margin: "28px 0 12px" }}
          >
            <Typography.Title level={4} style={{ margin: 0 }}>
              Комментарии ({story.descendants})
            </Typography.Title>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => dispatch(fetchStory(Number(id)))}
            >
              Обновить комментарии
            </Button>
          </Flex>

          {!story.kids?.length && (
            <Card>
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="Комментариев пока нет"
              />
            </Card>
          )}
          {commentsError && (
            <Alert
              type="error"
              showIcon
              title={commentsError}
              style={{ marginBottom: 12 }}
            />
          )}

          <Flex
            component="ul"
            vertical
            gap={12}
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {story.kids?.map((id) => {
              const comment = comments[id];
              if (!comment) return null;
              return (
                <li key={id}>
                  <Card size="small">
                    <CommentItem comment={comment} />
                  </Card>
                </li>
              );
            })}
          </Flex>
          {commentsLoading && (
            <Flex justify="center" style={{ padding: 16 }}>
              <Spin />
            </Flex>
          )}
        </>
      )}
    </>
  );
};

export default StoryPage;
