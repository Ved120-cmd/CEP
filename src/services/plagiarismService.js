const delay = (ms) => new Promise((r) => setTimeout(r, ms));

const mockPlagiarismResults = [
  { submissionId: 1, studentName: 'Alex Johnson', assignmentTitle: 'Database Normalization Analysis', similarityScore: 12, sources: ['Wikipedia (3%)', 'Textbook Chapter 5 (9%)'], flag: 'low' },
  { submissionId: 2, studentName: 'Emily Chen', assignmentTitle: 'Database Normalization Analysis', similarityScore: 45, sources: ['GeeksForGeeks (20%)', 'Peer submission #3 (15%)', 'Stack Overflow (10%)'], flag: 'medium' },
  { submissionId: 3, studentName: 'Marcus Williams', assignmentTitle: 'Database Normalization Analysis', similarityScore: 78, sources: ['Peer submission #1 (40%)', 'Online article (25%)', 'Wikipedia (13%)'], flag: 'high' },
  { submissionId: 4, studentName: 'Alex Johnson', assignmentTitle: 'Research Paper on AI Ethics', similarityScore: 8, sources: ['Journal article (5%)', 'News article (3%)'], flag: 'low' },
  { submissionId: 5, studentName: 'Priya Patel', assignmentTitle: 'Research Paper on AI Ethics', similarityScore: 62, sources: ['Published paper (35%)', 'Blog post (17%)', 'Wikipedia (10%)'], flag: 'high' },
];

export const plagiarismService = {
  async getSimilarityData() {
    await delay(700);
    return [...mockPlagiarismResults];
  },

  async getSubmissionDetail(submissionId) {
    await delay(400);
    return mockPlagiarismResults.find((r) => r.submissionId === submissionId) || null;
  },
};
