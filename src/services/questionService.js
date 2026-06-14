import axiosInstance from '../api/axiosInstance';

export const getAllQuestions = async () => {
  const res = await axiosInstance.get('/questions');
  return res.data.data;
};

export const getQuestionById = async (id) => {
  const res = await axiosInstance.get(`/questions/${id}`);
  return res.data.data;
};

export const upvoteQuestion = async (questionId, token) => {
  const res = await axiosInstance.post(`/questions/${questionId}/upvote`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

export const downvoteQuestion = async (questionId, token) => {
  const res = await axiosInstance.post(`/questions/${questionId}/downvote`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

export const createQuestion = async (questionData, token) => {
  const res = await axiosInstance.post('/questions', questionData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

export const getAnswersByQuestionId = async (questionId) => {
  const res = await axiosInstance.get(`/questions/${questionId}/answers`);
  return res.data.data;
};

export const createAnswerForQuestion = async (questionId, answerText, token) => {
  const res = await axiosInstance.post(`/questions/${questionId}/answers`, { text: answerText }, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};