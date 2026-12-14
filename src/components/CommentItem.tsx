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
    <>
      {comment.deleted ? (
        <div>[Комментарий удалён]</div>
      ) : comment.dead ? (
        <div>[Комментарий скрыт модераторами]</div>
      ) : (
        <div>
          <div dangerouslySetInnerHTML={{ __html: comment.text ?? "" }} />
          <div> {comment.by} </div>
          <div> {formatDate(comment.time)} </div>
        </div>
      )}
      {answers ? (
        <button
          onClick={() => {
            if (!isOpen && comment.kids) dispatch(fetchComments(comment.kids));
            setIsOpen(!isOpen);
          }}
        >
          {isOpen ? "Скрыть" : `Ответы(${answers})`}
        </button>
      ) : null}
      {isOpen && (
        <ul>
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
    </>
  );
};

export default CommentItem;
