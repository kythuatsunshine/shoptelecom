<template>
  <div class="rule-container" :style="backgroundStyle">
    <div class="rule-content">
      <h1 class="rule-title">
        {{ ruleTitle }}
      </h1>
      <div
        class="rule-html"
        v-html="ruleContent"
      ></div>
      <button class="continue-button" @click="handleContinue">
        {{ continueButtonText }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "Rule",
  props: {
    ruleData: {
      type: Object,
      default: () => ({}),
    },
    locale: {
      type: String,
      default: "vi",
    },
    backgroundStyle: {
      type: Object,
      default: null,
    },
  },
  computed: {
    ruleTitle() {
      // Title theo locale: vi -> "Thể lệ", en -> "Rules"
      return this.locale === "en" ? "Rules" : "Thể lệ";
    },
    ruleContent() {
      // API trả về result là mảng [{ locale, content, imageUrl, ... }]
      const list = Array.isArray(this.ruleData?.result)
        ? this.ruleData.result
        : [];
      if (!list.length) return "";

      const found = list.find((item) => item.locale === this.locale);
      const item = found || list[0];
      return item?.content || "";
    },
    continueButtonText() {
      // API hiện tại không trả buttonText rõ ràng cho từng locale -> fallback theo locale
      const buttonText = this.ruleData?.result?.buttonText;
      if (typeof buttonText === "string") return buttonText;
      if (buttonText && typeof buttonText === "object") {
        return (
          buttonText[this.locale] ||
          buttonText.vi ||
          (this.locale === "en" ? "Continue" : "Tiếp tục")
        );
      }
      return this.locale === "en" ? "Continue" : "Tiếp tục";
    },
  },
  methods: {
    handleContinue() {
      this.$emit("continue");
    },
  },
};
</script>

<style scoped>
.rule-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: auto;
  padding: 20px;
}

.rule-content {
  max-width: 800px;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.rule-title {
  font-size: 1.8rem;
  font-weight: 800;
  text-align: center;
  margin: 0 0 10px 0;
  color: #2d5a2d;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.1);
}

.rule-html {
  color: #333;
  font-size: 1.1rem;
  line-height: 1.8;
  text-align: left;
}

.rule-html :deep(h1),
.rule-html :deep(h2),
.rule-html :deep(h3) {
  color: #2d5a2d;
  margin-top: 20px;
  margin-bottom: 15px;
}

.rule-html :deep(p) {
  margin-bottom: 15px;
}

.rule-html :deep(ul),
.rule-html :deep(ol) {
  margin-left: 20px;
  margin-bottom: 15px;
}

.rule-html :deep(li) {
  margin-bottom: 8px;
}

.continue-button {
  align-self: center;
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: white;
  border: none;
  border-radius: 15px;
  padding: 15px 50px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(255, 152, 0, 0.3);
  border: 2px solid #ffeb3b;
  margin-top: 10px;
}

.continue-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
}

.continue-button:active {
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .rule-container {
    padding: 15px;
  }

  .rule-content {
    padding: 25px 20px;
  }

   .rule-title {
    font-size: 1.4rem;
    margin-bottom: 8px;
  }

  .rule-html {
    font-size: 1rem;
    line-height: 1.6;
  }

  .continue-button {
    padding: 12px 40px;
    font-size: 1.1rem;
    width: 100%;
    max-width: 250px;
  }
}
</style>

