import axios from 'axios';
import {
  MOCK_EVENTS,
  MOCK_USERS,
  MOCK_APPLICATIONS,
  MOCK_CERTIFICATES,
  MOCK_NOTIFICATIONS,
  MOCK_COMMUNITY_POSTS,
  MOCK_LEADERBOARD,
  MOCK_ANALYTICS
} from './mockData';

// Create configured Axios instance
const api = axios.create({
  baseURL: 'https://api.volunteer360.internal/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Artificial delay helper to simulate real-world backend API latencies & skeleton loading
const simulateLatency = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API Handler Interceptor / Service Adapter
export const mockApiService = {
  // Auth Services
  async login(email, password, role = 'volunteer') {
    await simulateLatency(500);
    const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    return {
      token: `mock-jwt-token-${user.id}`,
      user: { ...user, role }
    };
  },

  async signup(userData) {
    await simulateLatency(600);
    const newUser = {
      id: `vol-${Date.now()}`,
      ...userData,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      hoursCount: 0,
      impactPoints: 100,
      rank: 'Bronze Rookie',
      badges: []
    };
    return { token: `mock-jwt-token-${newUser.id}`, user: newUser };
  },

  // Events Services
  async getEvents(filters = {}) {
    await simulateLatency(450);
    let events = [...MOCK_EVENTS];
    if (filters.category && filters.category !== 'All') {
      events = events.filter(e => e.category.toLowerCase() === filters.category.toLowerCase());
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      events = events.filter(e => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.location.toLowerCase().includes(q));
    }
    if (filters.isRemote !== undefined) {
      events = events.filter(e => e.isRemote === filters.isRemote);
    }
    return events;
  },

  async getEventById(id) {
    await simulateLatency(350);
    const event = MOCK_EVENTS.find(e => e.id === id);
    if (!event) throw new Error('Event not found');
    return event;
  },

  async createEvent(eventData) {
    await simulateLatency(600);
    const newEvent = {
      id: `evt-${Date.now()}`,
      ...eventData,
      spotsTaken: 0,
      status: 'Upcoming',
      organizerAvatar: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=250'
    };
    MOCK_EVENTS.unshift(newEvent);
    return newEvent;
  },

  // Applications
  async applyToEvent(eventId, volunteerId, message) {
    await simulateLatency(500);
    const event = MOCK_EVENTS.find(e => e.id === eventId);
    if (event) {
      event.spotsTaken += 1;
    }
    const newApp = {
      id: `app-${Date.now()}`,
      eventId,
      eventTitle: event ? event.title : 'Volunteering Event',
      volunteerId,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Approved',
      message
    };
    MOCK_APPLICATIONS.unshift(newApp);
    return newApp;
  },

  async getApplications(role = 'volunteer', userId = 'vol-1') {
    await simulateLatency(400);
    if (role === 'organizer') {
      return MOCK_APPLICATIONS;
    }
    return MOCK_APPLICATIONS.filter(a => a.volunteerId === userId);
  },

  async updateApplicationStatus(appId, status) {
    await simulateLatency(350);
    const app = MOCK_APPLICATIONS.find(a => a.id === appId);
    if (app) app.status = status;
    return app;
  },

  // User Profile
  async getUserProfile(userId = 'vol-1') {
    await simulateLatency(300);
    return MOCK_USERS.find(u => u.id === userId) || MOCK_USERS[0];
  },

  async updateUserProfile(userId, profileData) {
    await simulateLatency(450);
    const user = MOCK_USERS.find(u => u.id === userId) || MOCK_USERS[0];
    Object.assign(user, profileData);
    return user;
  },

  // Certificates & Portfolio
  async getCertificates(userId = 'vol-1') {
    await simulateLatency(400);
    return MOCK_CERTIFICATES;
  },

  // Notifications
  async getNotifications() {
    await simulateLatency(300);
    return MOCK_NOTIFICATIONS;
  },

  async markNotificationRead(id) {
    await simulateLatency(200);
    const n = MOCK_NOTIFICATIONS.find(item => item.id === id);
    if (n) n.read = true;
    return MOCK_NOTIFICATIONS;
  },

  // Community
  async getCommunityPosts() {
    await simulateLatency(400);
    return MOCK_COMMUNITY_POSTS;
  },

  async createCommunityPost(postData) {
    await simulateLatency(500);
    const newPost = {
      id: `post-${Date.now()}`,
      ...postData,
      timestamp: 'Just now',
      likes: 0,
      comments: []
    };
    MOCK_COMMUNITY_POSTS.unshift(newPost);
    return newPost;
  },

  // Leaderboard & Analytics
  async getLeaderboard() {
    await simulateLatency(350);
    return MOCK_LEADERBOARD;
  },

  async getAnalytics() {
    await simulateLatency(450);
    return MOCK_ANALYTICS;
  }
};

export default api;
