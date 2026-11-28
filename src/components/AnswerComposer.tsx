import { useRef, useState, type Dispatch } from "react";
import { ActionType } from "../engine/types";

export type AnswerAction = {
  type: ActionType;
  text?: string;
};

export function AnswerComposer({
  dispatch,
  disabled,
  onAnswerFocus,
  onEmptyAnswer,
  onAnswer,
}: {
  dispatch: Dispatch<AnswerAction>;
  disabled: boolean;
  onAnswerFocus?: (anchor: HTMLElement) => void;
  onEmptyAnswer?: (anchor: HTMLElement) => void;
  onAnswer?: (text: string) => void;
}) {
  const [answer, setAnswer] = useState("");
  const answerInputRef = useRef<HTMLTextAreaElement>(null);

  return (
    <form
      className="answer-composer"
      onSubmit={(event) => {
        event.preventDefault();
        if (!answer.trim()) {
          if (answerInputRef.current) onEmptyAnswer?.(answerInputRef.current);
          return;
        }
        dispatch({ type: ActionType.ANSWER, text: answer });
        onAnswer?.(answer);
        setAnswer("");
      }}
    >
      <label className="sr-only" htmlFor="answer-input">
        Respond to user
      </label>
      <textarea
        ref={answerInputRef}
        disabled={disabled}
        id="answer-input"
        className="answer-composer-input"
        onFocus={(event) => onAnswerFocus?.(event.currentTarget)}
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }}
        placeholder="Respond to user…"
        rows={3}
      />
      <button
        type="submit"
        disabled={disabled || !answer.trim()}
        className="answer-composer-send"
        aria-label="Send response"
      >
        Send
      </button>
    </form>
  );
}
