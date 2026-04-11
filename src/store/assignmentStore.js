import { create } from 'zustand';
import { assignmentService } from '../services/assignmentService';
import { plagiarismService } from '../services/plagiarismService';

const useAssignmentStore = create((set, get) => ({
  assignments: [],
  submissions: [],
  plagiarismData: [],
  isLoading: false,
  error: null,

  fetchAssignments: async () => {
    set({ isLoading: true, error: null });
    try {
      const assignments = await assignmentService.fetchAssignments();
      set({ assignments, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  createAssignment: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const assignment = await assignmentService.createAssignment(data);
      set((state) => ({ assignments: [...state.assignments, assignment], isLoading: false }));
      return assignment;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  fetchSubmissions: async (assignmentId) => {
    set({ isLoading: true, error: null });
    try {
      const submissions = await assignmentService.fetchSubmissions(assignmentId);
      set({ submissions, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchStudentSubmissions: async (studentId) => {
    set({ isLoading: true, error: null });
    try {
      const submissions = await assignmentService.fetchStudentSubmissions(studentId);
      set({ submissions, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  uploadSubmission: async (assignmentId, studentId, file) => {
    set({ isLoading: true, error: null });
    try {
      const submission = await assignmentService.uploadSubmission(assignmentId, studentId, file);
      set((state) => ({ submissions: [...state.submissions, submission], isLoading: false }));
      return submission;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  fetchPlagiarismData: async () => {
    set({ isLoading: true, error: null });
    try {
      const plagiarismData = await plagiarismService.getSimilarityData();
      set({ plagiarismData, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },
}));

export default useAssignmentStore;
