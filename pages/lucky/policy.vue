<template>
    <div class="privacy-policy">
      <div class="policy-header">
        <h1>Chính Sách Quyền Riêng Tư</h1>
        <p>Chúng tôi cam kết bảo vệ quyền riêng tư của bạn.</p>
      </div>
  
      <div class="policy-content">
        <section v-for="section in sections" :key="section.id" class="policy-section">
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.content" :key="paragraph" class="policy-paragraph">
            {{ paragraph }}
          </p>
        </section>
      </div>
  
      <div class="policy-footer">
        <p>
          Nếu bạn có bất kỳ câu hỏi nào về chính sách này, vui lòng liên hệ với chúng tôi qua email:
          <a href="mailto:contact@kienhanhvien.com">contact@kienhanhvien.com</a>.
        </p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "PrivacyPolicy",
  layout: "blank",
    data() {
      return {
        sections: [
          {
            id: 1,
            title: "Thông Tin Chúng Tôi Thu Thập",
            content: [
              "Chúng tôi có thể thu thập thông tin cá nhân như tên, địa chỉ email khi bạn sử dụng trang web.",
              "Thông tin được thu thập tự động bao gồm địa chỉ IP, loại trình duyệt, và hoạt động của bạn trên trang web."
            ]
          },
          {
            id: 2,
            title: "Cách Chúng Tôi Sử Dụng Thông Tin",
            content: [
              "Thông tin được sử dụng để cải thiện trải nghiệm người dùng và cung cấp các dịch vụ tốt hơn.",
              "Chúng tôi không chia sẻ thông tin cá nhân của bạn với bên thứ ba mà không có sự đồng ý của bạn."
            ]
          },
          {
            id: 3,
            title: "Bảo Vệ Thông Tin",
            content: [
              "Chúng tôi sử dụng các biện pháp bảo mật tiên tiến để bảo vệ thông tin cá nhân của bạn.",
              "Tuy nhiên, không có hệ thống bảo mật nào là tuyệt đối an toàn và chúng tôi không thể đảm bảo hoàn toàn bảo vệ."
            ]
          }
        ]
      };
    }
  };
  </script>
  
  <style scoped>
  .privacy-policy {
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    margin: 20px;
    padding: 20px;
    background: #f9f9f9;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  .policy-header {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .policy-header h1 {
    font-size: 2.4em;
    color: #2c3e50;
  }
  
  .policy-header p {
    font-size: 1.2em;
    color: #7f8c8d;
  }
  
  .policy-content {
    margin-top: 20px;
  }
  
  .policy-section {
    margin-bottom: 20px;
  }
  
  .policy-section h2 {
    font-size: 1.8em;
    color: #2980b9;
    margin-bottom: 10px;
  }
  
  .policy-paragraph {
    font-size: 1em;
    margin-bottom: 10px;
  }
  
  .policy-footer {
    margin-top: 30px;
    font-size: 0.9em;
    color: #7f8c8d;
    text-align: center;
  }
  
  .policy-footer a {
    color: #2980b9;
    text-decoration: none;
  }
  
  .policy-footer a:hover {
    text-decoration: underline;
  }
  </style>
  