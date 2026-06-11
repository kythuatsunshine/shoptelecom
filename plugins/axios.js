export default function ({ $axios, redirect, store, $config }) {
  // Set base URL from runtime config (/_api_event qua nginx proxy)
  const apiBaseUrl = $config?.apiBaseUrl || "/_api_event";
  $axios.setBaseURL(apiBaseUrl);

  // Request interceptor
  $axios.onRequest((config) => {
    // Add auth token if available
    const token =
      store.state.auth?.token || localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers["Content-Type"] = "application/json";
    return config;
  });

  // Error interceptor
  $axios.onError((error) => {
    const code = parseInt(error.response && error.response.status);

    if (code === 401) {
      console.error("Unauthorized - redirecting to login");
      redirect("/lucky/login");
    }

    return Promise.reject(error);
  });
}
