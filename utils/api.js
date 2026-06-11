// API utility functions
// baseURL được set qua nuxt.config.js axios module và plugins/axios.js
// Nginx proxy: /_api_event/ -> http://backend:8899/

export const API_PREFIX = "api/v1/game";

// Common API endpoints (relative paths - axios baseURL sẽ prepend /_api_event)
export const API_ENDPOINTS = {
  // User endpoints
  USER_REGISTER: `${API_PREFIX}/user/register`,
  USER_PLAY: `${API_PREFIX}/user/play`,
  USER_LISTING: `${API_PREFIX}/user/listing`,

  // Event endpoints
  EVENT_DETAIL: `${API_PREFIX}/event/detail`,
  EVENT_CREATE: `${API_PREFIX}/event/create`,
  EVENT_UPDATE: `${API_PREFIX}/event/update`,
  EVENT_DELETE: `${API_PREFIX}/event/delete`,
  EVENT_LISTING: `${API_PREFIX}/event/listing`,

  // Event GET endpoints
  GET_AWARD: `${API_PREFIX}/event/get-award`,
  GET_TRANSLATION: `${API_PREFIX}/event/get-translation`,
  GET_SCRIPT: `${API_PREFIX}/event/get-script`,
  GET_RULE: `${API_PREFIX}/event/get-rule`,
  GET_APPLICATION: `${API_PREFIX}/event/get-application`,
  GET_BACKGROUND: `${API_PREFIX}/event/get-background`,
  GET_RECEIVE_CODE: `${API_PREFIX}/event/get-receive-code`,
  GET_SURVEY: `${API_PREFIX}/event/get-survey`,

  // Award
  AWARD_STATIC: `${API_PREFIX}/award/static`,

  // Script
  SCRIPT_CREATE: `${API_PREFIX}/script/create`,
  SCRIPT_FIND_ALL: `${API_PREFIX}/script/findAll`,

  // Upload
  UPLOAD_FILE: `${API_PREFIX}/upload/file`,

  // Code
  CREATE_CODE: `${API_PREFIX}/create/code`,
  CODE_LISTING: `${API_PREFIX}/code/listing`,
  CODE_EXPORT: `${API_PREFIX}/code/export`,
};

// Helper function to get auth headers
export const getAuthHeaders = () => {
  const token = localStorage.getItem("auth_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};
