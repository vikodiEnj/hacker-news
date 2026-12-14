import type { Story } from "../types/types";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";
import { Card, Flex, Tag, Typography } from "antd";
import { ClockCircleOutlined, UserOutlined } from "@ant-design/icons";

type StoryItemProps = {
  story: Story;
};

const StoryItem = ({ story }: StoryItemProps): React.JSX.Element => {
  return (
    <Link to={`/item/${story.id}`} style={{ display: "block" }}>
      <Card size="small" hoverable>
        <Typography.Text strong style={{ fontSize: 15 }}>
          {story.title}
        </Typography.Text>
        <Flex align="center" gap={12} wrap style={{ marginTop: 6 }}>
          <Tag color="orange" variant="filled" style={{ margin: 0 }}>
            ▲ {story.score}
          </Tag>
          <Typography.Text type="secondary">
            <UserOutlined /> {story.by}
          </Typography.Text>
          <Typography.Text type="secondary">
            <ClockCircleOutlined /> {formatDate(story.time)}
          </Typography.Text>
        </Flex>
      </Card>
    </Link>
  );
};

export default StoryItem;
