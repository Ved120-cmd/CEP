const delay = (ms) => new Promise((r) => setTimeout(r, ms));

let mockAssignments = [
  { id: 1, title: 'Research Paper on AI Ethics', description: 'Write a 2000-word paper on AI ethics in modern society.', dueDate: '2026-04-15', createdBy: 2, createdAt: '2026-03-10' },
  { id: 2, title: 'Data Structures Essay', description: 'Compare and contrast tree-based vs hash-based data structures.', dueDate: '2026-04-20', createdBy: 2, createdAt: '2026-03-12' },
  { id: 3, title: 'Machine Learning Report', description: 'Analyze supervised vs unsupervised learning with real-world examples.', dueDate: '2026-04-25', createdBy: 2, createdAt: '2026-03-14' },
  { id: 4, title: 'Database Normalization Analysis', description: 'Explain 1NF through 5NF with practical examples.', dueDate: '2026-03-18', createdBy: 2, createdAt: '2026-03-05' },
];

let mockSubmissions = [
  { id: 1, assignmentId: 4, studentId: 1, studentName: 'Alex Johnson', fileName: 'db_normalization.pdf', submittedAt: '2026-03-17', status: 'reviewed', similarityScore: 12 },
  { id: 2, assignmentId: 4, studentId: 3, studentName: 'Emily Chen', fileName: 'normalization_essay.pdf', submittedAt: '2026-03-16', status: 'reviewed', similarityScore: 45 },
  { id: 3, assignmentId: 4, studentId: 4, studentName: 'Marcus Williams', fileName: 'db_normal_forms.docx', submittedAt: '2026-03-17', status: 'reviewed', similarityScore: 78 },
  { id: 4, assignmentId: 1, studentId: 1, studentName: 'Alex Johnson', fileName: 'ai_ethics_paper.pdf', submittedAt: '2026-03-15', status: 'reviewed', similarityScore: 8 },
  { id: 5, assignmentId: 1, studentId: 5, studentName: 'Priya Patel', fileName: 'ethics_ai.pdf', submittedAt: '2026-03-14', status: 'reviewed', similarityScore: 62 },
  { id: 6, assignmentId: 2, studentId: 6, studentName: 'James Lee', fileName: 'data_structures.pdf', submittedAt: '2026-03-15', status: 'pending', similarityScore: null },
  { id: 7, assignmentId: 3, studentId: 1, studentName: 'Alex Johnson', fileName: 'ml_report.pdf', submittedAt: '2026-03-18', status: 'pending', similarityScore: null },
];

let nextAssignmentId = 5;
let nextSubmissionId = 8;

export const assignmentService = {
  async fetchAssignments() {
    await delay(600);
    return [...mockAssignments];
  },

  async createAssignment(data) {
    await delay(500);
    const assignment = { ...data, id: nextAssignmentId++, createdAt: new Date().toISOString().split('T')[0], createdBy: 2 };
    mockAssignments.push(assignment);
    return assignment;
  },

  async fetchSubmissions(assignmentId) {
    await delay(500);
    if (assignmentId) return mockSubmissions.filter((s) => s.assignmentId === assignmentId);
    return [...mockSubmissions];
  },

  async fetchStudentSubmissions(studentId) {
    await delay(500);
    return mockSubmissions.filter((s) => s.studentId === studentId);
  },

  async uploadSubmission(assignmentId, studentId, file) {
    await delay(1000);
    const submission = {
      id: nextSubmissionId++,
      assignmentId,
      studentId,
      studentName: 'Alex Johnson',
      fileName: file.name,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      similarityScore: null,
    };
    mockSubmissions.push(submission);
    return submission;
  },
};
