import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchComments } from "../store/commentsSlice";
import type { StoryComment } from "../types/types";
import { formatDate } from "../utils/formatDate";
import { useState } from "react";

type CommentItemProps = {
  comment: StoryComment;
};

const CommentItem = ({ comment }: CommentItemProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const answers = comment.kids?.length;
  const dispatch = useAppDispatch();
  const comments = useAppSelector((state) => state.comments.comments);
  return (
    <div className="comment">
      {comment.deleted ? (
        <div className="comment__removed">[Комментарий удалён]</div>
      ) : comment.dead ? (
        <div className="comment__removed">[Комментарий скрыт модераторами]</div>
      ) : (
        <>
          <div className="comment__meta">
            <span className="comment__avatar" aria-hidden="true">
              {comment.by?.[0]?.toUpperCase()}
            </span>
            <span className="comment__author">{comment.by}</span>
            <span className="comment__date">{formatDate(comment.time)}</span>
          </div>
          <div
            className="comment__text"
            dangerouslySetInnerHTML={{ __html: comment.text ?? "" }}
          />
        </>
      )}
      {answers ? (
        <button
          className="link-btn"
          onClick={() => {
            if (!isOpen && comment.kids) dispatch(fetchComments(comment.kids));
            setIsOpen(!isOpen);
          }}
        >
          {isOpen ? "▾ Скрыть ответы" : `▸ Ответы (${answers})`}
        </button>
      ) : null}
      {isOpen && (
        <ul className="comment-list comment-list--nested">
          {comment.kids?.map((id) => {
            const child = comments[id];
            if (!child) return null;
            return (
              <li key={id}>
                <CommentItem comment={child} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default CommentItem;
