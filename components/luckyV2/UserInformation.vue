<template>
  <div class="user-information-container">
    <!-- Title above form -->
    <h1 class="main-title">{{ $t("v2.mainTitle") }}</h1>

    <!-- Main form container -->
    <div class="form-container">
      <form @submit.prevent="handleSubmit" class="registration-form">
        <!-- Facebook Name Field -->
        <div class="form-field">
          <div class="input-container">
            <span class="inline-label">{{ $t("v2.facebookName") }}</span>
            <input
              id="facebookName"
              v-model="formData.facebookName"
              type="text"
              class="form-input"
              :placeholder="$t('v2.facebookNamePlaceholder')"
              required
            />
          </div>
        </div>

        <!-- Customer ID Field -->
        <div class="form-field">
          <div class="input-container">
            <span class="inline-label">{{ $t("v2.customerId") }}</span>
            <input
              id="customerId"
              v-model="formData.customerId"
              type="text"
              class="form-input"
              :placeholder="$t('v2.customerIdPlaceholder')"
              required
            />
          </div>
        </div>

        <!-- Email Field -->
        <div class="form-field">
          <div class="input-container">
            <span class="inline-label">{{ $t("email") }}</span>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              class="form-input"
              :placeholder="$t('v2.emailPlaceholder')"
              required
            />
          </div>
        </div>

        <!-- Reward Spin Code Field -->
        <div class="form-field">
          <div class="input-container">
            <span class="inline-label">{{ $t("v2.rewardCode") }}</span>
            <input
              id="rewardCode"
              v-model="formData.rewardCode"
              type="text"
              class="form-input"
              :placeholder="$t('v2.rewardCodePlaceholder')"
              required
            />
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="submit-button"
          :disabled="!isFormReady || isLoading"
          :class="{ 'submit-button--disabled': !isFormReady || isLoading }"
        >
          {{ $t("v2.continue") }}
        </button>
      </form>
      <!-- Lucky Wheel Image - positioned to the right of form -->
      <div class="wheel-container">
        <img
          src="~assets/img/luckyV2/wheel_blur.png"
          alt="Vòng quay may mắn"
          class="lucky-wheel"
        />
      </div>
    </div>

    <!-- Bottom text below form -->
    <h1 class="bottom-text">{{ $t("v2.bottomText") }}</h1>

    <!-- Lucky Wheel Image -->
  </div>
</template>

<script>
export default {
  name: "UserInformation",
  data() {
    return {
      formData: {
        facebookName: "",
        customerId: "",
        email: "",
        rewardCode: "",
      },
      isLoading: false,
    };
  },
  computed: {
    isFormReady() {
      const { facebookName, customerId, email, rewardCode } = this.formData;
      return [facebookName, customerId, email, rewardCode].every(
        (v) => String(v || "").trim().length > 0
      );
    },
  },
  methods: {
    async handleSubmit() {
      // Validate form data
      if (this.validateForm()) {
        this.isLoading = true;
        try {
          // Get event ID from URL query parameters
          const urlParams = new URLSearchParams(window.location.search);
          const eventId = urlParams.get("event");

          if (!eventId) {
            this.$message.error("Không tìm thấy event ID");
            return;
          }

          // Prepare data for API
          const registerData = {
            linkFb: this.formData.facebookName,
            name: this.formData.customerId,
            email: this.formData.email,
            id_event: eventId,
            play_code: this.formData.rewardCode,
            phone: this.formData.customerId,
          };

          // Call register API
          const response = await this.$axios.post(
            "api/v1/game/user/register",
            registerData
          );

          if (response.data.code === 200) {
            // Store token from response
            const token = response.data.message;
            localStorage.setItem("user_token", token);

            // Emit event with form data to parent component
            this.$emit("form-submitted", this.formData);

            // Reset form after submission
            this.resetForm();
          } else {
            this.$message.error(
              "Đăng ký thất bại: " + (response.data.message || "Unknown error")
            );
          }
        } catch (error) {
          console.error("Error during registration:", error);
          this.$message.error(
            "Đăng ký thất bại: " +
              (error.response?.data?.message || error.message)
          );
        } finally {
          this.isLoading = false;
        }
      }
    },

    validateForm() {
      // Basic validation
      if (!this.formData.facebookName.trim()) {
        this.$message.error("Vui lòng nhập tên Facebook");
        return false;
      }

      if (!this.formData.customerId.trim()) {
        this.$message.error("Vui lòng nhập ID khách hàng");
        return false;
      }

      if (!this.formData.email.trim()) {
        this.$message.error("Vui lòng nhập email");
        return false;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.formData.email)) {
        this.$message.error("Email không hợp lệ");
        return false;
      }

      if (!this.formData.rewardCode.trim()) {
        this.$message.error("Vui lòng nhập mã quay thưởng");
        return false;
      }

      return true;
    },

    resetForm() {
      this.formData = {
        facebookName: "",
        customerId: "",
        email: "",
        rewardCode: "",
      };
    },
  },
};
</script>

<style scoped>
.user-information-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f8e8 0%, #e8f5e8 100%);
  padding: 20px;
  position: relative;
  overflow: hidden;
}

.main-title {
  color: #2d5a2d;
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  letter-spacing: 1px;
}

.form-container {
  position: relative;
  background: #4caf50;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 2px solid #ffffff;
  min-width: 400px;
  max-width: 500px;
  width: 100%;
  box-sizing: border-box;
  z-index: 10;
}

.registration-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
  z-index: 10;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-container {
  background: #ffffff;
  border-radius: 15px;
  padding: 8px 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  flex-direction: row;
}

.input-container:focus-within {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.inline-label {
  color: #2d5a2d;
  font-weight: 600;
  font-size: 1rem;
  white-space: nowrap;
  min-width: 120px;
  flex-shrink: 0;
}

.form-input {
  padding: 12px 15px;
  border: none;
  border-radius: 10px;
  background: transparent;
  font-size: 1rem;
  color: #333;
  flex: 1;
  outline: none;
}

.form-input::placeholder {
  color: #999;
  font-style: italic;
}

.submit-button {
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: white;
  border: none;
  border-radius: 15px;
  padding: 8px 40px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(255, 152, 0, 0.3);
  border: 2px solid #ffeb3b;
  margin-top: 10px;
  width: fit-content;
  align-self: center;
}

.submit-button--disabled,
.submit-button[disabled] {
  background: #bdbdbd;
  border: 2px solid #e0e0e0;
  color: #f5f5f5;
  cursor: not-allowed;
  box-shadow: none;
}

.submit-button[disabled]:hover {
  transform: none;
  box-shadow: none;
}

.submit-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
}

.submit-button:active {
  transform: translateY(-1px);
}

.bottom-text {
  color: #2d5a2d;
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  margin-top: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  letter-spacing: 1px;
}

/* Lucky Wheel Image */
.wheel-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.lucky-wheel {
  position: absolute;
  height: 90%;
  width: auto;
  right: -45%;
  z-index: 0;
  clip-path: polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%);
}

/* Responsive design */
@media (max-width: 768px) {
  .user-information-container {
    padding: 15px;
  }

  .main-title {
    font-size: 1.8rem;
    margin-bottom: 20px;
    line-height: 1.2;
  }

  .form-container {
    padding: 25px 20px;
    min-width: auto;
    max-width: 75%;
    width: 75%;
  }

  .bottom-text {
    font-size: 1.8rem;
    margin-top: 20px;
    line-height: 1.2;
  }

  .input-container {
    padding: 12px 15px;
    gap: 10px;
    flex-direction: column;
    align-items: flex-start;
  }

  .inline-label {
    min-width: auto;
    font-size: 0.9rem;
    margin-bottom: 5px;
  }

  .form-input {
    width: 100%;
    font-size: 0.9rem;
  }

  .submit-button {
    padding: 12px 30px;
    font-size: 1.1rem;
    width: 100%;
    max-width: 200px;
  }

  .lucky-wheel {
    height: 60%;
    right: -30%;
    clip-path: polygon(75% 0%, 100% 0%, 100% 100%, 75% 100%);
  }
}

@media (max-width: 480px) {
  .user-information-container {
    padding: 10px;
  }

  .main-title {
    font-size: 1.4rem;
    margin-bottom: 15px;
    line-height: 1.3;
  }

  .form-container {
    padding: 20px 15px;
    min-width: auto;
    max-width: 80%;
    width: 80%;
  }

  .bottom-text {
    font-size: 1.4rem;
    margin-top: 15px;
    line-height: 1.3;
  }

  .input-container {
    padding: 10px 12px;
    gap: 8px;
    flex-direction: column;
    align-items: flex-start;
  }

  .inline-label {
    min-width: auto;
    font-size: 0.8rem;
    margin-bottom: 4px;
  }

  .form-input {
    width: 100%;
    font-size: 0.8rem;
    padding: 10px 12px;
  }

  .submit-button {
    padding: 10px 25px;
    font-size: 0.9rem;
    width: 100%;
    max-width: 160px;
  }

  .lucky-wheel {
    height: 60%;
    right: -25%;
    clip-path: polygon(75% 0%, 100% 0%, 100% 100%, 75% 100%);
  }
}

@media (max-width: 360px) {
  .user-information-container {
    padding: 8px;
  }

  .main-title {
    font-size: 1.2rem;
    margin-bottom: 12px;
  }

  .form-container {
    padding: 15px 10px;
    min-width: auto;
    max-width: 85%;
    width: 85%;
  }

  .bottom-text {
    font-size: 1.2rem;
    margin-top: 12px;
  }

  .input-container {
    padding: 8px 10px;
    gap: 6px;
  }

  .inline-label {
    font-size: 0.75rem;
    margin-bottom: 3px;
  }

  .form-input {
    font-size: 0.75rem;
    padding: 8px 10px;
  }

  .submit-button {
    padding: 8px 20px;
    font-size: 0.8rem;
    max-width: 140px;
  }

  .lucky-wheel {
    height: 60%;
    right: -20%;
    clip-path: polygon(75% 0%, 100% 0%, 100% 100%, 75% 100%);
  }
}
</style>
