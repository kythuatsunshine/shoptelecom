export default () => {
  window.fbAsyncInit = function () {
    FB.init({
      appId: '598387949270191', // Thay YOUR_APP_ID bằng App ID từ Facebook
      cookie: true,
      xfbml: true,
      version: 'v16.0', // Dùng phiên bản mới nhất
    });
  };

  (function (d, s, id) {
    let js,
      fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) return;
    js = d.createElement(s);
    js.id = id;
    js.src = 'https://connect.facebook.net/en_US/sdk.js';
    fjs.parentNode.insertBefore(js, fjs);
  })(document, 'script', 'facebook-jssdk');
};
