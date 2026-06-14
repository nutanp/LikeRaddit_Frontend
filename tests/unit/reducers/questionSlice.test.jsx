import { describe, it, expect } from "vitest";
import questionReducer, {
  fetchQuestions,
  postQuestion,
} from "../../../src/reducers/questionSlice";

const initialState = {
  questions: [],
  currentQuestion: null,
  loading: false,
  error: null,
};

describe("questionSlice reducer", () => {
  it("should return the initial state", () => {
    expect(questionReducer(undefined, { type: "unknown" })).toEqual(
      initialState,
    );
  });

  describe("fetchQuestions", () => {
    it("should set loading true on pending", () => {
      const state = questionReducer(
        initialState,
        fetchQuestions.pending("requestId"),
      );
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });

    it("should set questions on fulfilled", () => {
      const mockQuestions = [{ _id: "1", title: "Test Question" }];
      const state = questionReducer(
        { ...initialState, loading: true },
        fetchQuestions.fulfilled(mockQuestions, "requestId"),
      );
      expect(state.loading).toBe(false);
      expect(state.questions).toEqual(mockQuestions);
    });

    it("should set error on rejected", () => {
      const state = questionReducer(
        { ...initialState, loading: true },
        fetchQuestions.rejected(
          null,
          "requestId",
          undefined,
          "Failed to fetch questions",
        ),
      );
      expect(state.loading).toBe(false);
      expect(state.error).toBe("Failed to fetch questions");
    });
  });

  describe("postQuestion", () => {
    it("should set loading true on pending", () => {
      const state = questionReducer(
        initialState,
        postQuestion.pending("requestId"),
      );
      expect(state.loading).toBe(true);
    });

    it("should add question to list on fulfilled", () => {
      const newQuestion = { _id: "2", title: "New Question" };
      const state = questionReducer(
        { ...initialState, loading: true },
        postQuestion.fulfilled(newQuestion, "requestId", {
          title: "New Question",
          description: "",
          tags: [],
        }),
      );
      expect(state.loading).toBe(false);
      expect(state.questions).toContainEqual(newQuestion);
      expect(state.currentQuestion).toEqual(newQuestion);
    });

    it("should set error on rejected", () => {
      const state = questionReducer(
        { ...initialState, loading: true },
        postQuestion.rejected(
          null,
          "requestId",
          undefined,
          "Failed to post question",
        ),
      );
      expect(state.loading).toBe(false);
      expect(state.error).toBe("Failed to post question");
    });
  });
});
