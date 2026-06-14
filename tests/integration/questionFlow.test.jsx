import { describe, it, expect } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import questionReducer, {
  fetchQuestions,
  fetchQuestionById,
  postQuestion,
  voteQuestion,
} from "../../src/reducers/questionSlice";
import userReducer from "../../src/reducers/userSlice";
import { mockQuestions, mockUsers } from "../mocks/mockData";

function createTestStore(preloadedState) {
  return configureStore({
    reducer: {
      question: questionReducer,
      user: userReducer,
    },
    preloadedState,
  });
}

describe("Question Flow Integration Tests", () => {
  const authenticatedState = {
    user: {
      userInfo: mockUsers.user1,
      login: { status: "idle", error: null },
      registration: { status: "idle", error: null },
    },
  };

  describe("fetchQuestions", () => {
    it("should fetch all questions and update state", async () => {
      const store = createTestStore(authenticatedState);
      await store.dispatch(fetchQuestions());
      const state = store.getState().question;

      expect(state.loading).toBe(false);
      expect(state.questions).toHaveLength(mockQuestions.length);
      expect(state.questions[0].title).toBe(mockQuestions[0].title);
    });
  });

  describe("fetchQuestionById", () => {
    it("should fetch a single question and set currentQuestion", async () => {
      const store = createTestStore(authenticatedState);
      await store.dispatch(fetchQuestionById("question-1"));
      const state = store.getState().question;

      expect(state.loading).toBe(false);
      expect(state.currentQuestion).not.toBeNull();
      expect(state.currentQuestion._id).toBe("question-1");
      expect(state.currentQuestion.title).toBe(mockQuestions[0].title);
    });

    it("should set error when question not found", async () => {
      const store = createTestStore(authenticatedState);
      await store.dispatch(fetchQuestionById("nonexistent"));
      const state = store.getState().question;

      expect(state.loading).toBe(false);
      expect(state.error).toBeTruthy();
    });
  });

  describe("postQuestion", () => {
    it("should create a new question and add it to state", async () => {
      const store = createTestStore(authenticatedState);
      const questionData = {
        title: "How to test Redux?",
        description: "I need help writing tests.",
        tags: ["javascript"],
      };

      await store.dispatch(postQuestion(questionData));
      const state = store.getState().question;

      expect(state.loading).toBe(false);
      expect(state.questions.length).toBeGreaterThan(0);
      const posted = state.questions[state.questions.length - 1];
      expect(posted.title).toBe(questionData.title);
      expect(state.currentQuestion.title).toBe(questionData.title);
    });
  });

  describe("voteQuestion", () => {
    it("should upvote a question and update voteCount", async () => {
      const store = createTestStore(authenticatedState);

      // First fetch questions so state.questions is populated
      await store.dispatch(fetchQuestions());
      const question = store.getState().question.questions[0];

      await store.dispatch(voteQuestion({ question, voteType: "upvote" }));
      const state = store.getState().question;
      const updated = state.questions.find((q) => q._id === question._id);

      expect(updated.voteCount).toBe(question.voteCount + 1);
    });

    it("should downvote a question and update voteCount", async () => {
      const store = createTestStore(authenticatedState);

      await store.dispatch(fetchQuestions());
      const question = store.getState().question.questions[0];

      await store.dispatch(voteQuestion({ question, voteType: "downvote" }));
      const state = store.getState().question;
      const updated = state.questions.find((q) => q._id === question._id);

      expect(updated.voteCount).toBe(question.voteCount - 1);
    });
  });
});
