// dataService.js - Handles data storage and retrieval using localStorage

// Initialize sample data
export const initializeData = () => {
  // Check if data is already initialized
  if (!localStorage.getItem('initialized')) {
    // Sample users
    const users = [
      {
        id: '1',
        name: 'John Doe',
        email: 'student@example.com',
        password: 'password123',
        role: 'student'
      },
      {
        id: '2',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin'
      }
    ];
    
    // Sample achievements
    const achievements = [
      {
        id: '1',
        studentId: '1',
        name: 'Science Fair Winner',
        type: 'academic',
        date: '2023-05-15',
        description: 'First place in regional science fair',
        submittedOn: '2023-05-20T10:30:00Z',
        status: 'approved'
      },
      {
        id: '2',
        studentId: '1',
        name: 'Basketball Tournament MVP',
        type: 'sports',
        date: '2023-06-10',
        description: 'Named Most Valuable Player in school tournament',
        submittedOn: '2023-06-12T14:45:00Z',
        status: 'approved'
      }
    ];
    
    // Store data in localStorage
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('achievements', JSON.stringify(achievements));
    localStorage.setItem('initialized', 'true');
  }
};

// Authenticate user
export const authenticateUser = (email, password, role) => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  return users.find(u => u.email === email && u.password === password && (role ? u.role === role : true));
};

// Get user by ID
export const getUserById = (userId) => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  return users.find(u => u.id === userId);
};

// Get all users
export const getUsers = () => {
  return JSON.parse(localStorage.getItem('users')) || [];
};

// Get achievements by student ID
export const getAchievementsByStudentId = (studentId) => {
  const achievements = JSON.parse(localStorage.getItem('achievements')) || [];
  return achievements.filter(a => a.studentId === studentId);
};

// Compatibility: get achievements for a specific student
export const getStudentAchievements = (studentId) => {
  return getAchievementsByStudentId(studentId);
};

// Get all achievements (for admin)
export const getAllAchievements = () => {
  return JSON.parse(localStorage.getItem('achievements')) || [];
};

// Compatibility: get all achievements
export const getAchievements = () => {
  return JSON.parse(localStorage.getItem('achievements')) || [];
};

// Save new achievement
export const saveAchievement = (achievement) => {
  const achievements = JSON.parse(localStorage.getItem('achievements')) || [];
  achievements.push(achievement);
  localStorage.setItem('achievements', JSON.stringify(achievements));
  return achievement;
};

// Update achievement status
export const updateAchievementStatus = (achievementId, status) => {
  const achievements = JSON.parse(localStorage.getItem('achievements')) || [];
  const updatedAchievements = achievements.map(a => {
    if (a.id === achievementId) {
      return { ...a, status };
    }
    return a;
  });
  localStorage.setItem('achievements', JSON.stringify(updatedAchievements));
  return updatedAchievements.find(a => a.id === achievementId);
};

// Register a new user (student or admin)
export const registerUser = (user) => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.some(u => u.email === user.email)) {
    return { error: 'Email already registered' };
  }
  const newUser = { id: Date.now().toString(), ...user };
  localStorage.setItem('users', JSON.stringify([...users, newUser]));
  return { user: newUser };
};