const MOCK_USERS = [
  { id: 1, email: 'student@test.com', password: 'password', role: 'student', name: 'Alex Johnson' },
  { id: 2, email: 'teacher@test.com', password: 'password', role: 'teacher', name: 'Dr. Sarah Miller' },
];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const authService = {
  async login(email, password, role) {
    await delay(800);
    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (!user) throw new Error('Invalid credentials');
    const token = btoa(JSON.stringify({ id: user.id, role: user.role, exp: Date.now() + 86400000 }));
    return { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token };
  },

  async logout() {
    await delay(300);
    return { success: true };
  },
};
