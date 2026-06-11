<template>
  <div v-if="show" class="receive-code-overlay" @click.self="handleBackdropClick">
    <div class="receive-code-modal" :style="backgroundStyle">
      <div class="modal-content">
        <h2 class="modal-title" v-if="title">{{ title }}</h2>
        <div class="code-display">
          <p class="code-label">{{ prizeLabelText }}</p>
          <div class="code-value">{{ prizeName }}</div>
          <template v-if="showWinningCode">
            <p class="code-label" v-if="codeLabel">{{ codeLabel }}</p>
            <div class="code-value code-value--secondary">{{ winningCode }}</div>
          </template>
        </div>
        <button class="continue-button" @click="handleContinue">
          {{ continueButtonText }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ReceiveCode",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    receiveCodeData: {
      type: Object,
      default: () => ({}),
    },
    prizeName: {
      type: String,
      default: "",
    },
    winningCode: {
      type: String,
      default: "",
    },
    showWinningCode: {
      type: Boolean,
      default: true,
    },
    locale: {
      type: String,
      default: "vi",
    },
    closeOnBackdrop: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    backgroundStyle() {
      const imageUrl = this.receiveCodeData?.result?.imageUrl;
      if (imageUrl) {
        return {
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        };
      }
      return {
        background: "rgba(255, 255, 255, 0.98)",
      };
    },
    title() {
      const content = this.receiveCodeData?.result?.content;
      if (typeof content === "string") return content;
      return content?.[this.locale] || content?.vi || "Mã trúng thưởng";
    },
    codeLabel() {
      const label = this.receiveCodeData?.result?.codeLabel;
      if (typeof label === "string") return label;
      return label?.[this.locale] || label?.vi || "Mã trúng thưởng của bạn:";
    },
    prizeLabelText() {
      return this.locale === "en" ? "You won:" : "Bạn đã trúng thưởng:";
    },
    continueButtonText() {
      const text = this.receiveCodeData?.result?.buttonText;
      if (typeof text === "string") return text;
      return text?.[this.locale] || text?.vi || "Tiếp tục";
    },
  },
  methods: {
    handleContinue() {
      this.$emit("continue");
    },
    handleBackdropClick() {
      if (this.closeOnBackdrop) {
        this.$emit("continue");
      }
    },
  },
};
</script>

<style scoped>
.receive-code-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(5px);
}

.receive-code-modal {
  background: white;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 3px solid #4caf50;
  max-width: 500px;
  width: 90%;
  animation: popupSlideIn 0.5s ease-out;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes popupSlideIn {
  from {
    opacity: 0;
    transform: translateY(-50px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.modal-title {
  color: #2d5a2d;
  font-size: 2.5rem;
  font-weight: bold;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

.code-display {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.code-label {
  color: #333;
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
}

.code-value {
  background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  padding: 14px 20px;
  border-radius: 15px;
  letter-spacing: 0.4px;
  box-shadow: 0 4px 16px rgba(76, 175, 80, 0.3);
  border: 2px solid #45a049;
  word-break: break-word;
}

.code-value--secondary {
  font-size: 1.2rem;
  letter-spacing: 2px;
}

.continue-button {
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: white;
  border: none;
  border-radius: 15px;
  padding: 15px 40px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(255, 152, 0, 0.3);
  border: 2px solid #ffeb3b;
  align-self: center;
}

.continue-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
}

.continue-button:active {
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .receive-code-modal {
    padding: 25px 20px;
    max-width: 90%;
  }

  .modal-title {
    font-size: 2rem;
  }

  .code-value {
    font-size: 1.5rem;
    padding: 15px 30px;
    letter-spacing: 2px;
  }

  .continue-button {
    padding: 12px 30px;
    font-size: 1.1rem;
    width: 100%;
    max-width: 250px;
  }
}
</style>

