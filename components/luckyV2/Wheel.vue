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
          :aria-label="$t('v2.wheelAlt')"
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
            <!-- outer rims -->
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
            <template v-for="(seg, index) in computedSegments">
              <path
                :key="'seg-' + index"
                :d="seg.path"
                :fill="`url(#${seg.gradientId})`"
                stroke="#ffffff"
                stroke-width="4"
              />
              <g :key="'label-' + index" :transform="`rotate(${seg.midAngle})`">
                <text
                  class="wheel-amount"
                  :transform="`translate(0, -${labelRadius}) rotate(90) translate(0, ${amountOffsetPx})`"
                  text-anchor="middle"
                  dominant-baseline="middle"
                >
                  {{ seg.amount }}
                </text>
                <text
                  class="wheel-unit"
                  :transform="`translate(0, -${labelRadius}) rotate(90) translate(0, ${unitOffsetPx})`"
                  text-anchor="middle"
                  dominant-baseline="middle"
                >
                  {{ seg.unit }}
                </text>
              </g>
            </template>
            <!-- center hub -->
            <circle
              :r="hubRadius"
              fill="#2e7d32"
              stroke="#cddc39"
              stroke-width="6"
            />
          </g>
        </svg>
        <button class="spin-button" @click="spinWheel" :disabled="isSpinning">
          {{ $t("v2.spin") }}
        </button>
      </div>
    </div>

    <!-- Prize Popup -->
    <div v-if="showPrizePopup" class="prize-popup-overlay">
      <div class="prize-popup">
        <h2 class="popup-title">{{ $t("v2.popupTitle") }}</h2>
        <p class="popup-prize">
          {{ $t("v2.popupWonPrefix") }} {{ displayedPrizeName }}
        </p>
        <p v-if="winningCode" class="popup-winning-code">
          Mã trúng thưởng: <strong>{{ winningCode }}</strong>
        </p>
        <button class="popup-button" @click="handleContinue">
          {{ $t("v2.continue") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Wheel",
  props: {
    prizes: {
      type: Array,
      default: () => [],
    },
    eventId: {
      type: [String, Number],
      default: null,
    },
  },
  data() {
    return {
      isSpinning: false,
      wheelRotation: 0,
      showPrizePopup: false,
      backgroundLoaded: false,
      spinDurationMs: 5000,
      selectedPrize: null,
      winningCode: null,
    };
  },
  mounted() {
    // Preload background image
    this.preloadBackground();
  },
  computed: {
    currentLocale() {
      return (this.$i18n && this.$i18n.locale) || "vi";
    },
    radius() {
      // Keep within viewBox (1000x1000) without clipping outer rims
      return 460; // was 480
    },
    labelRadius() {
      return Math.round(this.radius * 0.62);
    },
    hubRadius() {
      return 40;
    },
    // center the two-line label vertically inside a segment by offsetting amount/unit
    amountOffsetPx() {
      return -10; // move amount slightly up
    },
    unitOffsetPx() {
      return 26; // move unit slightly down
    },
    spinDurationSeconds() {
      return this.spinDurationMs / 1000;
    },
    displayedPrizeName() {
      if (!this.selectedPrize) return "";

      // Handle different prize data structures
      if (this.selectedPrize.nameVi && this.selectedPrize.nameEn) {
        // Original structure with Vietnamese/English names
        return this.currentLocale === "en"
          ? this.selectedPrize.nameEn
          : this.selectedPrize.nameVi;
      } else {
        // New API structure with just 'name'
        return this.selectedPrize.name || "Unknown Prize";
      }
    },
    backgroundStyle() {
      try {
        let url;
        let backgroundSize;

        // Check if it's mobile screen
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
          // Mobile background images
          if (this.currentLocale === "en") {
            url = require("~/assets/img/luckyV2/en_mobile_bg.png");
          } else {
            url = require("~/assets/img/luckyV2/mobile_bg.png");
          }
          backgroundSize = "contain";
        } else {
          // Desktop background images
          if (this.currentLocale === "en") {
            url = require("~/assets/img/luckyV2/en_bg.png");
          } else {
            url = require("~/assets/img/luckyV2/bg.png");
          }
          backgroundSize = "cover";
        }

        return {
          backgroundImage: `url(${url})`,
          backgroundSize: backgroundSize,
        };
      } catch (e) {
        // Fallback to default background
        const url = require("~/assets/img/luckyV2/bg.png");
        return {
          backgroundImage: `url(${url})`,
          backgroundSize: "cover",
        };
      }
    },
    computedSegments() {
      // Use props prizes if available, otherwise fallback to default prizes
      const prizesToUse =
        this.prizes && this.prizes.length > 0
          ? this.prizes
          : this.defaultPrizes;
      const segmentAngle = 360 / prizesToUse.length;

      return prizesToUse.map((prize, index) => {
        const start = index * segmentAngle;
        const end = start + segmentAngle;
        const path = this.describeSector(0, 0, 0, this.radius, start, end);
        const mid = start + segmentAngle / 2;

        // Handle different prize data structures
        let label, amount, unit;
        if (prize.nameVi && prize.nameEn) {
          // Original structure with Vietnamese/English names
          label = this.currentLocale === "en" ? prize.nameEn : prize.nameVi;
          const split = this.splitAmountAndUnit(label);
          amount = split.amount;
          unit = split.unit;
        } else {
          // New API structure with just 'name'
          label = prize.name || `Prize ${index + 1}`;
          amount = prize.name || `Prize ${index + 1}`;
          unit = "";
        }

        return {
          path,
          color: prize.color || this.getRandomColor(),
          midAngle: mid,
          label,
          amount,
          unit,
          gradientId: this.segmentGradients[index].id,
        };
      });
    },
    segmentGradients() {
      // generate random linear-gradients for each segment
      const prizesToUse =
        this.prizes && this.prizes.length > 0
          ? this.prizes
          : this.defaultPrizes;
      return prizesToUse.map((_, idx) => {
        const start = this.randomBrightColor();
        const end = this.randomBrightColor();
        return { id: `segGrad${idx}` + this._uid, start, end };
      });
    },
    // Fallback prizes if no props provided
    defaultPrizes() {
      return [
        {
          id: 1,
          nameVi: "¥10.000 tiền mặt",
          nameEn: "¥10,000 cash",
          color: "#ff0000",
        },
        {
          id: 2,
          nameVi: "¥1000 cước tháng",
          nameEn: "¥1000 monthly fee",
          color: "#ffff00",
        },
        {
          id: 3,
          nameVi: "¥600 cước tháng",
          nameEn: "¥600 monthly fee",
          color: "#00ff00",
        },
        {
          id: 4,
          nameVi: "¥500 cước tháng",
          nameEn: "¥500 monthly fee",
          color: "#ff6600",
        },
        {
          id: 5,
          nameVi: "¥300 cước tháng",
          nameEn: "¥300 monthly fee",
          color: "#ffff00",
        },
        {
          id: 6,
          nameVi: "¥200 cước tháng",
          nameEn: "¥200 monthly fee",
          color: "#ff6600",
        },
        {
          id: 7,
          nameVi: "¥100 cước tháng",
          nameEn: "¥100 monthly fee",
          color: "#00ff00",
        },
        {
          id: 8,
          nameVi: "¥1000 cước tháng",
          nameEn: "¥1000 monthly fee",
          color: "#00ff00",
        },
        {
          id: 9,
          nameVi: "¥20.000 tiền mặt",
          nameEn: "¥20,000 cash",
          color: "#ff0000",
        },
      ];
    },
  },
  methods: {
    spinWheel() {
      if (this.isSpinning) return;

      this.isSpinning = true;

      // Randomize spin duration for more natural feel (4.5s - 6.0s)
      this.spinDurationMs = 4500 + Math.floor(Math.random() * 1500);

      // Call API to get winning prize
      this.getWinningPrize();
    },

    async getWinningPrize() {
      try {
        // Get token from localStorage
        const token = localStorage.getItem("user_token");
        if (!token) {
          this.$message.error("Không tìm thấy token người dùng");
          this.isSpinning = false;
          return;
        }

        // Call play API
        const response = await this.$axios.get(
          "api/v1/game/user/play",
          {
            params: { token },
          }
        );

        if (response.data.code === 200) {
          const result = response.data.result;
          const winningAwardId = result.id_award;
          const winningCode = result.winning_code;

          // Find the prize with matching ID
          const prizesToUse =
            this.prizes && this.prizes.length > 0
              ? this.prizes
              : this.defaultPrizes;
          const winningPrizeIndex = prizesToUse.findIndex(
            (prize) => prize.id.toString() === winningAwardId
          );

          if (winningPrizeIndex !== -1) {
            // Set the winning prize
            this.selectedPrize = prizesToUse[winningPrizeIndex];
            this.winningCode = winningCode; // Store winningCode

            // Calculate rotation to land on the winning prize
            const segmentAngle = 360 / prizesToUse.length;
            const targetAngle =
              (360 - (winningPrizeIndex * segmentAngle + segmentAngle / 2)) %
              360;

            // Add multiple full rotations for dramatic effect (3-5 rotations)
            const fullRotations = 3 + Math.floor(Math.random() * 3);
            const finalRotation =
              this.wheelRotation + fullRotations * 360 + targetAngle;

            // Animate the wheel rotation
            this.wheelRotation = finalRotation;
          } else {
            this.isSpinning = false;
          }
        } else {
          this.$message.error(
            "Lấy thông tin giải thưởng thất bại: " + response.data.message
          );
          this.isSpinning = false;
        }
      } catch (error) {
        console.error("Error getting winning prize:", error);
        this.$message.error(
          "Lấy thông tin giải thưởng thất bại: " +
            (error.response?.data?.message || error.message)
        );
        this.isSpinning = false;
      }
    },

    handleContinue() {
      // Log award data when continuing
      if (this.eventId) {
      }
      this.$emit("spin", this.selectedPrize);
    },

    polarToCartesian(cx, cy, r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180.0;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    },
    describeSector(cx, cy, innerR, outerR, startAngle, endAngle) {
      // outer arc
      const startOuter = this.polarToCartesian(cx, cy, outerR, startAngle);
      const endOuter = this.polarToCartesian(cx, cy, outerR, endAngle);
      const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
      // path from center to start outer, arc to end outer, back to center
      return [
        `M ${cx} ${cy}`,
        `L ${startOuter.x} ${startOuter.y}`,
        `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
        `Z`,
      ].join(" ");
    },

    splitAmountAndUnit(label) {
      // Expect formats like "¥1000 monthly fee", "10.000¥ tiền mặt", etc.
      // Heuristic: amount is the part containing currency/number, unit is the rest
      // Prioritize keeping the currency symbol with the number.
      const parts = label.split(/\s+/);
      if (parts.length <= 1) return { amount: label, unit: "" };
      // Find the token that contains a digit
      const firstNumberIdx = parts.findIndex((p) => /\d/.test(p));
      if (firstNumberIdx === -1) return { amount: label, unit: "" };

      // Expand left or right to include currency symbol '¥' if separated
      let amountTokens = [parts[firstNumberIdx]];
      if (firstNumberIdx > 0 && /[¥￥]/.test(parts[firstNumberIdx - 1])) {
        amountTokens.unshift(parts[firstNumberIdx - 1]);
      }
      if (/¥$/.test(parts[firstNumberIdx])) {
        // already includes trailing currency symbol
      } else if (
        firstNumberIdx < parts.length - 1 &&
        /^[¥￥]/.test(parts[firstNumberIdx + 1])
      ) {
        amountTokens.push(parts[firstNumberIdx + 1]);
      }

      const amount = amountTokens.join(" ");
      const unit = label.replace(amount, "").trim();
      return { amount: amount.replace(/\s+/g, " "), unit };
    },

    randomBrightColor() {
      // HSL with high saturation and medium-lightness for vibrancy
      const h = Math.floor(Math.random() * 360);
      const s = 75 + Math.floor(Math.random() * 20); // 75-95%
      const l = 45 + Math.floor(Math.random() * 10); // 45-55%
      return `hsl(${h}, ${s}%, ${l}%)`;
    },

    getRandomColor() {
      // Fallback color generation if API doesn't provide colors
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

    onSpinTransitionEnd(event) {
      if (event.propertyName !== "transform") return;
      if (!this.isSpinning) return;
      this.isSpinning = false;
      // Show result after 0.5s delay
      setTimeout(() => {
        this.showPrizePopup = true;
      }, 300);
    },

    resetWheel() {
      this.winningCode = null;
      this.selectedPrize = null;
      this.showPrizePopup = false;
    },

    preloadBackground() {
      const img = new Image();
      img.onload = () => {
        this.backgroundLoaded = true;
      };
      try {
        let url;

        // Check if it's mobile screen
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
          // Mobile background images
          if (this.currentLocale === "en") {
            url = require("~/assets/img/luckyV2/en_wheel.png");
          } else {
            url = require("~/assets/img/luckyV2/wheel.png");
          }
        } else {
          // Desktop background images
          if (this.currentLocale === "en") {
            url = require("~/assets/img/luckyV2/en_bg.png");
          } else {
            url = require("~/assets/img/luckyV2/bg.png");
          }
        }

        img.src = url;
      } catch (e) {
        img.src = require("~/assets/img/luckyV2/bg.png");
      }
    },

    randomBackgroundGradient() {
      const make = () => {
        const h = Math.floor(Math.random() * 360);
        const h2 = (h + 30 + Math.floor(Math.random() * 60)) % 360;
        const s = 70 + Math.floor(Math.random() * 20); // 70-90%
        const l = 85 + Math.floor(Math.random() * 10); // 85-95% very light
        const a = 0.55; // overlay to lighten dark bg
        return {
          start: `hsla(${h}, ${s}%, ${l}%, ${a})`,
          end: `hsla(${h2}, ${s}%, ${l}%, ${a})`,
        };
      };
      this.backgroundGradientColors = make();
    },
  },
};
</script>

<style scoped>
.wheel-page {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-size: cover;
  background-position: top center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.content {
  width: 100%;
  max-width: 1280px;
  display: flex;
  justify-content: flex-end; /* push to right side */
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
  font-size: 52px;
  font-weight: 900;
  font-family: "Circular Std", "BeauSansPro", "Roboto", sans-serif;
  fill: #ffffff;
  paint-order: stroke;
  stroke: rgba(0, 0, 0, 0.4);
  stroke-width: 2.5px;
  letter-spacing: 0.5px;
  text-rendering: optimizeLegibility;
}

.wheel-unit {
  font-size: 40px;
  font-weight: 800;
  font-family: "Circular Std", "BeauSansPro", "Roboto", sans-serif;
  fill: #ffffff;
  paint-order: stroke;
  stroke: rgba(0, 0, 0, 0.35);
  stroke-width: 2px;
  letter-spacing: 0.3px;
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

.spin-button:hover {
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

.spin-button:disabled:hover {
  transform: none;
  box-shadow: none;
}

/* Prize Popup Styles */
.prize-popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.prize-popup {
  background: white;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 3px solid #4caf50;
  max-width: 400px;
  width: 90%;
  animation: popupSlideIn 0.5s ease-out;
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

.popup-title {
  color: #2d5a2d;
  font-size: 2.5rem;
  font-weight: bold;
  margin: 0 0 20px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

.popup-prize {
  color: #4caf50;
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0 0 30px 0;
  line-height: 1.4;
}

.popup-winning-code {
  color: #333;
  font-size: 1.1rem;
  font-weight: 500;
  margin: 0 0 30px 0;
  line-height: 1.4;
}

.popup-button {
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
}

.popup-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
}

.popup-button:active {
  transform: translateY(-1px);
}

@media (max-width: 1024px) {
  .right-panel {
    width: 60%;
  }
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
  .wheel-image {
    max-width: 420px;
  }
}

@media (max-width: 480px) {
  .content {
    justify-content: center;
    align-items: flex-end;
    padding-bottom: 30px;
    height: 100vh;
  }
  .right-panel {
    width: 100%;
    height: 50vh;
    justify-content: flex-end;
    padding-bottom: 5vh;
  }
  .wheel-image {
    max-width: 320px;
  }
  .spin-button {
    padding: 10px 36px;
    font-size: 1.1rem;
  }

  .prize-popup {
    padding: 25px 20px;
    max-width: 320px;
  }

  .popup-title {
    font-size: 2rem;
  }

  .popup-prize {
    font-size: 1.1rem;
  }

  .popup-button {
    padding: 12px 30px;
    font-size: 1.1rem;
  }
}
</style>
