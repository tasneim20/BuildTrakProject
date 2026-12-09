const API_URL = 'YOUR_BACKEND_URL/api';

export const environment = {
  production: false,

  api: {
    auth: {
      register: `${API_URL}/auth/register`,
      login: `${API_URL}/auth/login`,
      me: `${API_URL}/auth/me`,
      logout: `${API_URL}/auth/logout`,
      profile: `${API_URL}/auth/profile`,
      changePassword: `${API_URL}/auth/change-password`,
    },

    projects: `${API_URL}/projects`,
  },
};
