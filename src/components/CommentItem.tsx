import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchComments } from "../store/commentsSlice";
import type { StoryComment } from "../types/types";
import { formatDate } from "../utils/formatDate";
import { useState } from "react";
import { Avatar, Button, Flex, Typography, theme } from "antd";
import { DownOutlined, RightOutlined } from "@ant-design/icons";

type CommentItemProps = {
  comment: StoryComment;
};

const CommentItem = ({ comment }: CommentItemProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const answers = comment.kids?.length;
  const dispatch = useAppDispatch();
  const comments = useAppSelector((state) => state.comments.comments);
  const { token } = theme.useToken();
  return (
    <div>
      {comment.deleted ? (
        <Typography.Text type="secondary" italic>
          [Комментарий удалён]
        </Typography.Text>
      ) : comment.dead ? (
        <Typography.Text type="secondary" italic>
          [Комментарий скрыт модераторами]
        </Typography.Text>
      ) : (
        <>
          <Flex align="center" gap={8} wrap>
            <Avatar
              size={24}
              style={{
                backgroundColor: token.colorPrimaryBg,
                color: token.colorPrimary,
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {comment.by?.[0]?.toUpperCase()}
            </Avatar>
            <Typography.Text strong>{comment.by}</Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 13 }}>
              {formatDate(comment.time)}
            </Typography.Text>
          </Flex>
          <Typography
            style={{ margin: "4px 0 0 32px", overflowWrap: "anywhere" }}
          >
            <div dangerouslySetInnerHTML={{ __html: comment.text ?? "" }} />
          </Typography>
        </>
      )}
      {answers ? (
        <Button
          type="link"
          size="small"
          icon={isOpen ? <DownOutlined /> : <RightOutlined />}
          style={{
            paddingLeft: 0,
            marginLeft: comment.deleted || comment.dead ? 0 : 32,
          }}
          onClick={() => {
            if (!isOpen && comment.kids) dispatch(fetchComments(comment.kids));
            setIsOpen(!isOpen);
          }}
        >
          {isOpen ? "Скрыть ответы" : `Ответы (${answers})`}
        </Button>
      ) : null}
      {isOpen && (
        <Flex
          component="ul"
          vertical
          gap={14}
          style={{
            listStyle: "none",
            margin: "10px 0 0 11px",
            padding: "0 0 0 18px",
            borderLeft: `2px solid ${token.colorBorderSecondary}`,
          }}
        >
          {comment.kids?.map((id) => {
            const child = comments[id];
            if (!child) return null;
            return (
              <li key={id}>
                <CommentItem comment={child} />
              </li>
            );
          })}
        </Flex>
      )}
    </div>
  );
};

export default CommentItem;
