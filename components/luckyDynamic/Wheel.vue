<template>
  <div class="wheel-page" :style="backgroundStyle">
    <div class="content">
      <div class="right-panel">
        <div class="prize-indicator"></div>
        <svg
          class="wheel-svg"
          :class="{ spinning: isSpinning }"
          viewBox="0 0 1000 1000"
          :style="{
            transform: `rotate(${wheelRotation}deg)`,
            transitionDuration: spinDurationSeconds + 's',
          }"
          @transitionend="onSpinTransitionEnd"
        >
          <defs>
            <linearGradient
              v-for="(g, idx) in segmentGradients"
              :key="'grad-' + idx"
              :id="g.id"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" :stop-color="g.start" />
              <stop offset="100%" :stop-color="g.end" />
            </linearGradient>
            <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0c8c3a" />
              <stop offset="100%" stop-color="#095a26" />
            </linearGradient>
          </defs>
          <g transform="translate(500, 500)">
            <circle
              :r="radius + 14"
              fill="none"
              stroke="url(#rimGrad)"
              stroke-width="26"
            />
            <circle
              :r="radius + 2"
              fill="none"
              stroke="#cddc39"
              stroke-width="6"
            />
            <g v-for="(seg, index) in computedSegments" :key="'seg-group-' + index">
              <path
                :d="seg.path"
                :fill="`url(#${seg.gradientId})`"
                stroke="#ffffff"
                stroke-width="4"
              />
              <g :transform="`rotate(${seg.midAngle})`">
                <text
                  class="wheel-amount"
                  :transform="`translate(0, -${labelRadius}) rotate(90) translate(0, ${amountOffsetPx})`"
                  text-anchor="middle"
                  dominant-baseline="middle"
                >
                  {{ seg.label }}
                </text>
              </g>
            </g>
            <circle
              :r="hubRadius"
              fill="#2e7d32"
              stroke="#cddc39"
              stroke-width="6"
            />
          </g>
        </svg>
        <button class="spin-button" @click="spinWheel" :disabled="isSpinning">
          {{ spinButtonText }}
        </button>
      </div>
    </div>
    <div v-if="showExpiredModal" class="expired-modal-overlay">
      <div class="expired-modal">
        <h3 class="expired-modal-title">{{ expiredModalTitle }}</h3>
        <p class="expired-modal-message">{{ expiredModalMessage }}</p>
        <button class="expired-modal-button" @click="closeExpiredModal">
          {{ expiredModalButtonText }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "WheelDynamic",
  props: {
    prizes: {
      type: Array,
      default: () => [],
    },
    eventId: {
      type: [String, Number],
      default: null,
    },
    backgroundData: {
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
  },
  data() {
    return {
      isSpinning: false,
      wheelRotation: 0,
      spinDurationMs: 5000,
      selectedPrize: null,
      winningCode: null,
      showExpiredModal: false,
    };
  },
  computed: {
    backgroundStyle() {
      // API get-background trả về result là mảng theo locale
      const backgroundList = Array.isArray(this.backgroundData?.result)
        ? this.backgroundData.result
        : [];
      const matched =
        backgroundList.find((item) => item?.locale === this.locale) ||
        backgroundList[0];
      const imageUrls = Array.isArray(matched?.imageUrl)
        ? matched.imageUrl
        : [];
      const isMobile = window.innerWidth <= 768;
      const imageUrl = imageUrls[isMobile ? 1 : 0] || imageUrls[0];

      if (imageUrl) {
        return {
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        };
      }

      // Fallback
      return {
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      };
    },
    spinButtonText() {
      const text = this.backgroundData?.result?.spinButtonText;
      if (typeof text === "string") return text;
      return text?.[this.locale] || text?.vi || "Quay";
    },
    expiredModalTitle() {
      return this.locale === "en" ? "Event Expired" : "Sự kiện đã hết hạn";
    },
    expiredModalMessage() {
      return this.locale === "en"
        ? "This event is no longer available."
        : "Sự kiện này đã hết hạn, vui lòng thử lại sau.";
    },
    expiredModalButtonText() {
      return this.locale === "en" ? "Close" : "Đóng";
    },
    radius() {
      return 460;
    },
    labelRadius() {
      return Math.round(this.radius * 0.62);
    },
    hubRadius() {
      return 40;
    },
    amountOffsetPx() {
      return -10;
    },
    spinDurationSeconds() {
      return this.spinDurationMs / 1000;
    },
    computedSegments() {
      const prizesToUse =
        this.prizes && this.prizes.length > 0 ? this.prizes : [];
      if (prizesToUse.length === 0) return [];

      const segmentAngle = 360 / prizesToUse.length;

      return prizesToUse.map((prize, index) => {
        const start = index * segmentAngle;
        const end = start + segmentAngle;
        const path = this.describeSector(0, 0, 0, this.radius, start, end);
        const mid = start + segmentAngle / 2;

        // Get prize name based on locale
        let label = "";
        if (prize.nameVi && prize.nameEn) {
          label = this.locale === "en" ? prize.nameEn : prize.nameVi;
        } else {
          label = prize.name || `Prize ${index + 1}`;
        }

        return {
          path,
          color: prize.color || this.getRandomColor(),
          midAngle: mid,
          label,
          gradientId: this.segmentGradients[index]?.id || `grad-${index}`,
        };
      });
    },
    segmentGradients() {
      const prizesToUse =
        this.prizes && this.prizes.length > 0 ? this.prizes : [];
      return prizesToUse.map((_, idx) => {
        const start = this.randomBrightColor();
        const end = this.randomBrightColor();
        return { id: `segGrad${idx}`, start, end };
      });
    },
  },
  methods: {
    spinWheel() {
      if (this.isSpinning) return;

      this.isSpinning = true;
      this.spinDurationMs = 4500 + Math.floor(Math.random() * 1500);
      this.getWinningPrize();
    },
    async getWinningPrize() {
      try {
        const token = localStorage.getItem("user_token");
        if (!token) {
          this.$message?.error("Không tìm thấy token người dùng");
          this.isSpinning = false;
          return;
        }

        // Call play API - adjust endpoint based on your API structure
        const response = await this.$axios.get(
          "api/v1/game/user/play",
          {
            params: { token },
          }
        );

        if (response.data.code === 200) {
          const result = response.data.result;
          const winningAwardId = result.id_award;
          if (
            result?.code === 403 ||
            String(winningAwardId || "").toLowerCase() === "time has expired"
          ) {
            this.isSpinning = false;
            this.showExpiredModal = true;
            return;
          }
          this.winningCode = result.winning_code;

          const prizesToUse =
            this.prizes && this.prizes.length > 0 ? this.prizes : [];
          const winningPrizeIndex = prizesToUse.findIndex(
            (prize) => prize.id.toString() === winningAwardId.toString()
          );

          if (winningPrizeIndex !== -1) {
            this.selectedPrize = prizesToUse[winningPrizeIndex];

            const segmentAngle = 360 / prizesToUse.length;
            const targetAngle =
              (360 - (winningPrizeIndex * segmentAngle + segmentAngle / 2)) %
              360;

            const fullRotations = 3 + Math.floor(Math.random() * 3);
            const finalRotation =
              this.wheelRotation + fullRotations * 360 + targetAngle;

            this.wheelRotation = finalRotation;
          } else {
            this.isSpinning = false;
          }
        } else {
          this.$message?.error(
            "Lấy thông tin giải thưởng thất bại: " + response.data.message
          );
          this.isSpinning = false;
        }
      } catch (error) {
        console.error("Error getting winning prize:", error);
        this.$message?.error(
          "Lấy thông tin giải thưởng thất bại: " +
            (error.response?.data?.message || error.message)
        );
        this.isSpinning = false;
      }
    },
    onSpinTransitionEnd(event) {
      if (event.propertyName !== "transform") return;
      if (!this.isSpinning) return;
      this.isSpinning = false;
      this.$emit("spin-complete", {
        prize: this.selectedPrize,
        winningCode: this.winningCode,
      });
    },
    polarToCartesian(cx, cy, r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180.0;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    },
    describeSector(cx, cy, innerR, outerR, startAngle, endAngle) {
      const startOuter = this.polarToCartesian(cx, cy, outerR, startAngle);
      const endOuter = this.polarToCartesian(cx, cy, outerR, endAngle);
      const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
      return [
        `M ${cx} ${cy}`,
        `L ${startOuter.x} ${startOuter.y}`,
        `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
        `Z`,
      ].join(" ");
    },
    randomBrightColor() {
      const h = Math.floor(Math.random() * 360);
      const s = 75 + Math.floor(Math.random() * 20);
      const l = 45 + Math.floor(Math.random() * 10);
      return `hsl(${h}, ${s}%, ${l}%)`;
    },
    getRandomColor() {
      const colors = [
        "#ff0000",
        "#ffff00",
        "#00ff00",
        "#ff6600",
        "#0000ff",
        "#ff00ff",
        "#00ffff",
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    },
    closeExpiredModal() {
      this.showExpiredModal = false;
    },
  },
};
</script>

<style scoped>
.wheel-page {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.content {
  width: 100%;
  max-width: 1280px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 20px;
}

.right-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 50%;
  position: relative;
}

.prize-indicator {
  position: absolute;
  top: -20px;
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-top: 25px solid #ff0000;
  z-index: 10;
}

.wheel-svg {
  width: 100%;
  max-width: 520px;
  height: auto;
  transition: transform 4s cubic-bezier(0.22, 1, 0.36, 1);
}

.wheel-svg.spinning {
  transition: transform 4s cubic-bezier(0.22, 1, 0.36, 1);
}

.wheel-amount {
  font-size: 32px;
  font-weight: 900;
  font-family: "Circular Std", "BeauSansPro", "Roboto", sans-serif;
  fill: #ffffff;
  paint-order: stroke;
  stroke: rgba(0, 0, 0, 0.4);
  stroke-width: 2.5px;
  letter-spacing: 0.5px;
  text-rendering: optimizeLegibility;
}

.spin-button {
  margin-top: 20px;
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: #fff;
  border: none;
  border-radius: 15px;
  padding: 12px 48px;
  font-size: 1.3rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(255, 152, 0, 0.3);
  border: 2px solid #ffeb3b;
}

.spin-button:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
}

.spin-button:disabled {
  background: #bdbdbd;
  border: 2px solid #e0e0e0;
  color: #f5f5f5;
  cursor: not-allowed;
  box-shadow: none;
}


.expired-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.expired-modal {
  width: 90%;
  max-width: 420px;
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.expired-modal-title {
  margin: 0 0 10px 0;
  color: #2d5a2d;
  font-size: 1.4rem;
  font-weight: 700;
}

.expired-modal-message {
  margin: 0 0 20px 0;
  color: #555;
}

.expired-modal-button {
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 10px 28px;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 768px) {
  .content {
    justify-content: center;
    align-items: flex-end;
    padding-bottom: 20px;
    height: 100vh;
  }
  .right-panel {
    width: 80%;
    height: 50vh;
    justify-content: flex-end;
    padding-bottom: 5vh;
  }
}
</style>
