<template>
    <div class="terms-of-service">
      <div class="tos-header">
        <h1>Điều Khoản Dịch Vụ</h1>
        <p>Vui lòng đọc kỹ các điều khoản dưới đây trước khi sử dụng dịch vụ của chúng tôi.</p>
      </div>
  
      <div class="tos-content">
        <section v-for="section in sections" :key="section.id" class="tos-section">
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.content" :key="paragraph" class="tos-paragraph">
            {{ paragraph }}
          </p>
        </section>
      </div>
  
      <div class="tos-footer">
        <p>
          Nếu bạn có bất kỳ câu hỏi nào liên quan đến điều khoản này, vui lòng liên hệ với chúng tôi qua email:
          <a href="mailto:support@kienhanhvien.com">support@simtheshop.com</a>.
        </p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "TermsOfService",
  layout: "blank",
    data() {
      return {
        sections: [
          {
            id: 1,
            title: "Phạm Vi Áp Dụng",
            content: [
              "Điều khoản này áp dụng cho tất cả người dùng truy cập và sử dụng dịch vụ mua bán sim thẻ trên trang web.",
              "Khi sử dụng dịch vụ, bạn đồng ý tuân thủ các điều khoản này."
            ]
          },
          {
            id: 2,
            title: "Quyền Lợi và Trách Nhiệm Của Người Dùng",
            content: [
              "Bạn có trách nhiệm cung cấp thông tin chính xác khi đăng ký và mua bán sim thẻ.",
              "Mọi hành vi gian lận, lạm dụng dịch vụ sẽ bị xử lý theo pháp luật hiện hành."
            ]
          },
          {
            id: 3,
            title: "Quyền Lợi và Trách Nhiệm Của Chúng Tôi",
            content: [
              "Chúng tôi cam kết cung cấp dịch vụ tốt nhất có thể và bảo vệ thông tin cá nhân của bạn.",
              "Chúng tôi có quyền từ chối cung cấp dịch vụ nếu phát hiện hành vi vi phạm điều khoản."
            ]
          },
          {
            id: 4,
            title: "Chính Sách Hoàn Tiền",
            content: [
              "Nếu giao dịch không thành công do lỗi từ hệ thống, chúng tôi sẽ hoàn tiền trong vòng 7 ngày làm việc.",
              "Bạn vui lòng cung cấp thông tin chi tiết giao dịch để chúng tôi xử lý nhanh chóng."
            ]
          }
        ]
      };
    }
  };
  </script>
  
  <style scoped>
  .terms-of-service {
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    margin: 20px;
    padding: 20px;
    background: #fdfdfd;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  .tos-header {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .tos-header h1 {
    font-size: 2.4em;
    color: #2c3e50;
  }
  
  .tos-header p {
    font-size: 1.2em;
    color: #7f8c8d;
  }
  
  .tos-content {
    margin-top: 20px;
  }
  
  .tos-section {
    margin-bottom: 20px;
  }
  
  .tos-section h2 {
    font-size: 1.8em;
    color: #27ae60;
    margin-bottom: 10px;
  }
  
  .tos-paragraph {
    font-size: 1em;
    margin-bottom: 10px;
  }
  
  .tos-footer {
    margin-top: 30px;
    font-size: 0.9em;
    color: #7f8c8d;
    text-align: center;
  }
  
  .tos-footer a {
    color: #27ae60;
    text-decoration: none;
  }
  
  .tos-footer a:hover {
    text-decoration: underline;
  }
  </style>
  