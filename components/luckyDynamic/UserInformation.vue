<template>
  <div class="user-information-container" :style="backgroundStyle">
    <!-- Wrapper: spacer trái = wheel để form nằm giữa; wheel cao = 1/3 form (set bằng JS) -->
    <div class="form-and-wheel">
      <div class="wheel-spacer" aria-hidden="true" />
      <div ref="formBlock" class="form-block">
        <h1 class="main-title" v-if="title">{{ title }}</h1>
        <form @submit.prevent="handleSubmit" class="registration-form">
          <div v-for="field in formFields" :key="field.key" class="form-field">
            <div class="input-container">
              <span class="inline-label">
                {{ field.label }}
                <span v-if="field.required" class="required-mark">*</span>
              </span>
              <input
                :id="field.key"
                v-model="formData[field.key]"
                :type="field.type || 'text'"
                class="form-input"
                :placeholder="field.placeholder || ''"
                :required="field.required"
              />
            </div>
          </div>
          <button
            type="submit"
            class="submit-button"
            :disabled="!isFormReady || isLoading"
            :class="{ 'submit-button--disabled': !isFormReady || isLoading }"
          >
            {{ submitButtonText }}
          </button>
        </form>
      </div>
      <div ref="wheelContainer" class="wheel-container">
        <img
          src="~assets/img/luckyV2/wheel_blur.png"
          alt="Vòng quay may mắn"
          class="lucky-wheel"
        />
      </div>
    </div>
    <h1 class="bottom-text" v-if="bottomText">{{ bottomText }}</h1>
  </div>
</template>

<script>
export default {
  name: "UserInformationDynamic",
  props: {
    applicationData: {
      type: Object,
      default: () => ({}),
    },
    locale: {
      type: String,
      default: "vi",
    },
    scriptName: {
      type: String,
      default: null,
    },
    /** Background giống màn Select Language / Rule (từ translationData) */
    pageBackgroundStyle: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      formData: {},
      isLoading: false,
      formResizeObserver: null,
    };
  },
  computed: {
    latestApplicationConfig() {
      const resultList = Array.isArray(this.applicationData?.result)
        ? this.applicationData.result
        : [];
      if (resultList.length > 0) {
        return resultList[resultList.length - 1];
      }
      // Fallback cho trường hợp API cũ trả object
      return this.applicationData?.result || {};
    },
    backgroundStyle() {
      if (
        this.pageBackgroundStyle &&
        Object.keys(this.pageBackgroundStyle).length > 0
      ) {
        return {
          ...this.pageBackgroundStyle,
          minHeight: "100vh",
          width: "100%",
        };
      }
      const imageUrls = Array.isArray(this.latestApplicationConfig?.image_url)
        ? this.latestApplicationConfig.image_url
        : [];
      const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;
      const imageUrl = imageUrls[isMobile ? 1 : 0] || imageUrls[0];
      if (imageUrl) {
        return {
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        };
      }
      return {
        background: "linear-gradient(135deg, #f8f8e8 0%, #e8f5e8 100%)",
      };
    },
    title() {
      const title = this.latestApplicationConfig?.title;
      if (typeof title === "string") return title;
      return title?.[this.locale] || title?.vi || "";
    },
    bottomText() {
      const text = this.latestApplicationConfig?.bottomText;
      if (typeof text === "string") return text;
      return text?.[this.locale] || text?.vi || "";
    },
    submitButtonText() {
      const text = this.latestApplicationConfig?.submitButtonText;
      if (typeof text === "string") return text;
      return text?.[this.locale] || text?.vi || "Tiếp tục";
    },
    formFields() {
      const isVi = this.locale === "vi";
      const cfg = this.latestApplicationConfig || {};
      const labels = {
        fullName: isVi ? "Họ và tên" : "Full name",
        email: isVi ? "Địa chỉ email" : "Email address",
        phone: isVi ? "Số điện thoại" : "Phone number",
        nationality: isVi ? "Quốc tịch" : "Nationality",
        linkFb: isVi ? "Link Facebook" : "Facebook link",
        playCode: isVi ? "Mã chơi" : "Play code",
      };
      const placeholders = {
        fullName: isVi ? "Nhập họ và tên" : "Enter full name",
        email: isVi ? "Nhập email" : "Enter email",
        phone: isVi ? "Nhập số điện thoại" : "Enter phone number",
        nationality: isVi ? "Nhập quốc tịch" : "Enter nationality",
        linkFb: isVi ? "Nhập link Facebook" : "Enter Facebook link",
        playCode: isVi ? "Nhập mã chơi" : "Enter play code",
      };

      const fields = [
        {
          key: "fullName",
          label: labels.fullName,
          placeholder: placeholders.fullName,
          required: Boolean(cfg.use_name),
          type: "text",
        },
        {
          key: "email",
          label: labels.email,
          placeholder: placeholders.email,
          required: Boolean(cfg.use_email),
          type: "email",
        },
        {
          key: "phone",
          label: labels.phone,
          placeholder: placeholders.phone,
          required: Boolean(cfg.use_phone),
          type: "text",
        },
        {
          key: "nationality",
          label: labels.nationality,
          placeholder: placeholders.nationality,
          required: Boolean(cfg.use_national),
          type: "text",
        },
        {
          key: "linkFb",
          label: labels.linkFb,
          placeholder: placeholders.linkFb,
          required: Boolean(cfg.use_linkPage),
          type: "text",
        },
      ];

      if (this.isScript2()) {
        fields.push({
          key: "playCode",
          label: labels.playCode,
          placeholder: placeholders.playCode,
          required: true,
          type: "text",
        });
      }

      fields.forEach((f) => {
        if (!Object.prototype.hasOwnProperty.call(this.formData, f.key)) {
          this.$set(this.formData, f.key, "");
        }
      });

      return fields;
    },
    isFormReady() {
      return this.formFields.every((field) => {
        if (!field.required) return true;
        const value = this.formData[field.key];
        return value && String(value).trim().length > 0;
      });
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.updateWheelHeight();

      const formEl = this.$refs.formBlock;
      if (formEl && typeof ResizeObserver !== "undefined") {
        this.formResizeObserver = new ResizeObserver(() => {
          this.updateWheelHeight();
        });
        this.formResizeObserver.observe(formEl);
      } else if (typeof window !== "undefined") {
        window.addEventListener("resize", this.updateWheelHeight);
      }
    });
  },
  beforeDestroy() {
    if (this.formResizeObserver) {
      this.formResizeObserver.disconnect();
      this.formResizeObserver = null;
    } else if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.updateWheelHeight);
    }
  },
  methods: {
    updateWheelHeight() {
      this.$nextTick(() => {
        const formEl = this.$refs.formBlock;
        const wheelEl = this.$refs.wheelContainer;
        if (formEl && wheelEl) {
          const formHeight = formEl.offsetHeight;
          const third = Math.max(80, Math.round(formHeight / 3));
          wheelEl.style.height = `${third}px`;
        }
      });
    },
    isScript2() {
      return (
        this.scriptName &&
        (this.scriptName.toLowerCase().includes("2") ||
          this.scriptName.toLowerCase() === "script2")
      );
    },
    async handleSubmit() {
      if (!this.validateForm()) {
        return;
      }

      this.isLoading = true;
      try {
        // Prepare data for API
        const submitData = {
          ...this.formData,
          id_event: this.getEventIdFromQuery(),
        };

        // Emit event with form data to parent component
        // Parent will handle API submission
        this.$emit("form-submitted", submitData);
      } catch (error) {
        console.error("Error during form submission:", error);
        this.$message?.error(
          "Gửi form thất bại: " +
            (error.response?.data?.message || error.message)
        );
      } finally {
        this.isLoading = false;
      }
    },
    validateForm() {
      // Validate required fields
      for (const field of this.formFields) {
        if (field.required) {
          const value = this.formData[field.key];
          if (!value || String(value).trim().length === 0) {
            this.$message?.error(`Vui lòng nhập ${field.label}`);
            return false;
          }
        }
      }

      // Email validation
      if (this.formData.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.formData.email)) {
          this.$message?.error("Email không hợp lệ");
          return false;
        }
      }

      return true;
    },
    getEventIdFromQuery() {
      if (typeof window === "undefined") return null;
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("event");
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
  padding: 20px;
  position: relative;
  overflow: hidden;
}

/* Form giữa màn hình: spacer trái = wheel để form-block nằm giữa */
.form-and-wheel {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  min-width: 400px;
  max-width: 720px;
  width: 100%;
  box-sizing: border-box;
  gap: 0;
}

.wheel-spacer {
  flex: 0 0 200px;
  width: 200px;
  min-width: 200px;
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

.form-block {
  flex: 0 0 auto;
  min-width: 380px;
  max-width: 500px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #4caf50;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 2px solid #ffffff;
  position: relative;
  z-index: 2;
}

.registration-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Input design giống luckyV2/UserInformation.vue */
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

.required-mark {
  color: #d32f2f;
  margin-left: 4px;
  font-weight: 700;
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
  font-weight: 400;
  opacity: 1;
  font-family: "Circular Std", "BeauSansPro", "Roboto", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.form-input::-webkit-input-placeholder {
  color: #999;
  font-style: italic;
  font-weight: 400;
  opacity: 1;
}

.form-input::-moz-placeholder {
  color: #999;
  font-style: italic;
  font-weight: 400;
  opacity: 1;
}

.form-input:-ms-input-placeholder {
  color: #999;
  font-style: italic;
  font-weight: 400;
}

.form-input::-ms-input-placeholder {
  color: #999;
  font-style: italic;
  font-weight: 400;
}

/* Wheel: nửa trái nằm dưới form, nửa phải sát cạnh phải form (margin-left âm để chồng lên) */
.wheel-container {
  flex: 0 0 200px;
  width: 200px;
  min-height: 80px;
  margin-left: -100px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  overflow: visible;
  pointer-events: none;
  background: transparent;
  position: relative;
  z-index: 1;
}

.lucky-wheel {
  height: 100%;
  width: auto;
  object-fit: cover;
  object-position: right center;
  margin-left: -50%;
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

.submit-button:hover:not(:disabled) {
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

@media (max-width: 768px) {
  .user-information-container {
    padding: 15px;
  }

  .main-title {
    font-size: 1.8rem;
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .form-and-wheel {
    flex-direction: column;
    min-width: auto;
    max-width: 90%;
  }

  .wheel-spacer {
    display: none;
  }

  .form-block {
    padding: 25px 20px;
    min-width: auto;
    max-width: 100%;
  }

  .wheel-container {
    width: 100%;
    height: auto;
    min-height: 120px;
    max-height: 160px;
    justify-content: center;
  }

  .lucky-wheel {
    height: 100%;
    width: auto;
    margin-left: 0;
    object-position: center;
  }

  .input-container {
    padding: 12px 15px;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .inline-label {
    min-width: auto;
    margin-bottom: 5px;
    font-size: 0.9rem;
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

  .bottom-text {
    font-size: 1.8rem;
    margin-top: 16px;
    line-height: 1.2;
  }
}

@media (max-width: 480px) {
  .user-information-container {
    padding: 10px;
  }

  .main-title {
    font-size: 1.5rem;
  }

  .form-and-wheel {
    max-width: 95%;
  }

  .form-block {
    padding: 20px 16px;
  }

  .wheel-container {
    min-height: 100px;
    max-height: 140px;
  }

  .lucky-wheel {
    margin-left: 0;
    object-position: center;
  }

  .bottom-text {
    font-size: 1.5rem;
  }
}
</style>
