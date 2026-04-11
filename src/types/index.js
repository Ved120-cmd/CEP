/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 * @property {string} email
 * @property {'student'|'teacher'} role
 */

/**
 * @typedef {Object} Assignment
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {string} dueDate
 * @property {number} createdBy
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Submission
 * @property {number} id
 * @property {number} assignmentId
 * @property {number} studentId
 * @property {string} studentName
 * @property {string} fileName
 * @property {string} submittedAt
 * @property {'pending'|'reviewed'} status
 * @property {number|null} similarityScore
 */

/**
 * @typedef {Object} PlagiarismResult
 * @property {number} submissionId
 * @property {string} studentName
 * @property {string} assignmentTitle
 * @property {number} similarityScore
 * @property {string[]} sources
 * @property {'low'|'medium'|'high'} flag
 */

export {};
