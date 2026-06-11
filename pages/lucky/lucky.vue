<template>
  <div class="dynamic-lucky-page">
    <!-- Loading State -->
    <div v-if="isLoading" class="loading-container">
      <div class="loading-spinner"></div>
      <p>Đang tải...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <h2>Lỗi</h2>
      <p>{{ error }}</p>
      <button @click="initialize">Thử lại</button>
    </div>

    <!-- Main Flow -->
    <template v-else>
      <!-- Step 1: Select Language -->
      <SelectLanguage
        v-show="currentStep === 'selectLanguage'"
        :translation-data="translationData"
        :supported-locales="supportedLocales"
        :current-locale="stateManager.state.locale"
        @language-selected="onLanguageSelected"
      />

      <!-- Step 2: Rule -->
      <Rule
        v-show="currentStep === 'rule'"
        :rule-data="ruleData"
        :locale="stateManager.state.locale"
        :background-style="ruleBackgroundStyle"
        @continue="onRuleContinue"
      />

      <!-- Step 3: User Information -->
      <UserInformation
        v-show="currentStep === 'userInformation'"
        :application-data="applicationData"
        :locale="stateManager.state.locale"
        :script-name="scriptName"
        :page-background-style="ruleBackgroundStyle"
        @form-submitted="onFormSubmitted"
      />

      <!-- Step 4: Wheel -->
      <Wheel
        v-show="currentStep === 'wheel'"
        :prizes="awards"
        :event-id="eventId"
        :background-data="backgroundData"
        :locale="stateManager.state.locale"
        :script-name="scriptName"
        @spin-complete="onSpinComplete"
      />

      <!-- Step 5: Receive Code (Only Script 1) -->
      <ReceiveCode
        v-if="currentStep === 'receiveCode'"
        :show="currentStep === 'receiveCode'"
        :receive-code-data="receiveCodeData"
        :prize-name="selectedPrizeName"
        :winning-code="stateManager.state.winningCode"
        :show-winning-code="isScript1"
        :locale="stateManager.state.locale"
        @continue="onReceiveCodeContinue"
      />

      <!-- Step 6: Finish -->
      <Finish
        v-show="currentStep === 'finish'"
        :survey-data="surveyData"
        :locale="stateManager.state.locale"
      />
    </template>
  </div>
</template>

<script>
import { GameEventService } from "~/services/gameEventService";
import { GameStateManager } from "~/utils/gameStateManager";
import SelectLanguage from "~/components/luckyDynamic/SelectLanguage.vue";
import Rule from "~/components/luckyDynamic/Rule.vue";
import UserInformation from "~/components/luckyDynamic/UserInformation.vue";
import Wheel from "~/components/luckyDynamic/Wheel.vue";
import ReceiveCode from "~/components/luckyDynamic/ReceiveCode.vue";
import Finish from "~/components/luckyDynamic/Finish.vue";

// Step definitions
const STEPS = {
  SELECT_LANGUAGE: "selectLanguage",
  RULE: "rule",
  USER_INFORMATION: "userInformation",
  WHEEL: "wheel",
  RECEIVE_CODE: "receiveCode",
  FINISH: "finish",
};

export default {
  name: "SsluckyDynamic",
  layout: "blank",
  components: {
    SelectLanguage,
    Rule,
    UserInformation,
    Wheel,
    ReceiveCode,
    Finish,
  },
  data() {
    return {
      // State machine
      currentStep: STEPS.SELECT_LANGUAGE,
      isLoading: true,
      error: null,

      // Services
      gameService: null,
      stateManager: null,

      // Event data
      eventId: null,
      eventDetail: null,
      scriptName: null,

      // API data
      translationData: [],
      ruleData: {},
      applicationData: {},
      backgroundData: {},
      receiveCodeData: {},
      surveyData: {},

      // Computed data
      awards: [],
      supportedLocales: ["vi", "en"],
    };
  },
  computed: {
    isScript1() {
      return this.stateManager ? this.stateManager.isScript1() : false;
    },
    selectedPrizeName() {
      const prize = this.stateManager?.state?.selectedPrize;
      if (!prize) return "";
      if (prize.nameVi && prize.nameEn) {
        return this.stateManager.state.locale === "en"
          ? prize.nameEn
          : prize.nameVi;
      }
      return prize.name || "";
    },
    ruleBackgroundStyle() {
      // Dùng cùng background với màn chọn ngôn ngữ
      const translationsArray = Array.isArray(this.translationData)
        ? this.translationData
        : Array.isArray(this.translationData?.result)
        ? this.translationData.result
        : [];

      if (!translationsArray.length || !this.stateManager) {
        return {};
      }

      const currentLocale = this.stateManager.state.locale || "vi";
      const found = translationsArray.find(
        (item) => item.locale === currentLocale
      );
      const translation = found || translationsArray[0];

      const imageUrls = translation?.backgroundImageUrl || [];
      const isMobile =
        typeof window !== "undefined" && window.innerWidth <= 768;
      const imageUrl = imageUrls[isMobile ? 1 : 0] || imageUrls[0];

      if (imageUrl) {
        return {
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        };
      }

      // Fallback gradient theo locale
      return {
        backgroundImage:
          currentLocale === "en"
            ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      };
    },
  },
  async mounted() {
    await this.initialize();
  },
  methods: {
    /**
     * Initialize the page
     */
    async initialize() {
      try {
        this.isLoading = true;
        this.error = null;

        // Get event ID from query
        const urlParams = new URLSearchParams(window.location.search);
        this.eventId = urlParams.get("event");

        if (!this.eventId) {
          throw new Error("Không tìm thấy event ID trong URL");
        }

        // Initialize services
        this.gameService = new GameEventService(this.$axios);
        this.stateManager = new GameStateManager();
        this.stateManager.initialize(this.eventId);

        // Detect locale from route
        const path = window.location.pathname;
        if (path.includes("/en")) {
          this.stateManager.setLocale("en");
        }

        // Fetch initial data
        await Promise.all([this.fetchEventDetail(), this.fetchEventScript()]);

        // Fetch translation data for Select Language screen
        await this.fetchTranslation();

        this.isLoading = false;
      } catch (error) {
        console.error("Initialization error:", error);
        this.error = error.message || "Có lỗi xảy ra khi khởi tạo";
        this.isLoading = false;
      }
    },

    /**
     * Fetch event detail
     */
    async fetchEventDetail() {
      try {
        const response = await this.gameService.getEventDetail(this.eventId);
        if (response.code === 200) {
          this.eventDetail = response;
          this.stateManager.setEventDetail(response);
          this.awards = response.result?.awardList || [];
          this.supportedLocales = response.result?.locales || ["vi", "en"];
        } else {
          throw new Error(response.message || "Không thể lấy thông tin event");
        }
      } catch (error) {
        console.error("Error fetching event detail:", error);
        throw error;
      }
    },

    /**
     * Fetch event script
     */
    async fetchEventScript() {
      try {
        const response = await this.gameService.getEventScript(this.eventId);
        if (response.code === 200) {
          this.stateManager.setScript(response);
          this.scriptName = response.result?.name || null;
        } else {
          throw new Error(response.message || "Không thể lấy thông tin script");
        }
      } catch (error) {
        console.error("Error fetching event script:", error);
        throw error;
      }
    },

    /**
     * Fetch translation data
     */
    async fetchTranslation() {
      try {
        const response = await this.gameService.getTranslation(this.eventId);
        if (response.code === 200) {
          // API trả về result là một mảng các bản dịch theo locale
          const translationsArray = Array.isArray(response.result)
            ? response.result
            : [];

          this.translationData = translationsArray;

          // Lưu vào state manager dưới dạng map theo locale (nếu cần dùng sau này)
          const translationsByLocale = translationsArray.reduce((acc, item) => {
            if (item && item.locale) {
              acc[item.locale] = item;
            }
            return acc;
          }, {});

          this.stateManager.setTranslations(translationsByLocale);
        }
      } catch (error) {
        console.error("Error fetching translation:", error);
      }
    },

    /**
     * Fetch rule data
     */
    async fetchRule() {
      try {
        const response = await this.gameService.getRule(this.eventId);
        if (response.code === 200) {
          this.ruleData = response;
        }
      } catch (error) {
        console.error("Error fetching rule:", error);
        this.$message?.error("Không thể tải thể lệ");
      }
    },

    /**
     * Fetch application data
     */
    async fetchApplication() {
      try {
        const response = await this.gameService.getApplication(this.eventId);
        if (response.code === 200) {
          this.applicationData = response;
        }
      } catch (error) {
        console.error("Error fetching application:", error);
        this.$message?.error("Không thể tải form đăng ký");
      }
    },

    /**
     * Fetch background data
     */
    async fetchBackground() {
      try {
        const response = await this.gameService.getBackground(this.eventId);
        if (response.code === 200) {
          this.backgroundData = response;
        }
      } catch (error) {
        console.error("Error fetching background:", error);
      }
    },

    /**
     * Fetch receive code data
     */
    async fetchReceiveCode() {
      try {
        const response = await this.gameService.getReceiveCode(this.eventId);
        if (response.code === 200) {
          this.receiveCodeData = response;
        }
      } catch (error) {
        console.error("Error fetching receive code:", error);
      }
    },

    /**
     * Fetch survey data
     */
    async fetchSurvey() {
      try {
        const response = await this.gameService.getSurvey(this.eventId);
        if (response.code === 200) {
          this.surveyData = response;
        }
      } catch (error) {
        console.error("Error fetching survey:", error);
      }
    },

    /**
     * Handle language selection
     */
    async onLanguageSelected(locale) {
      // Chuyển step trước để tránh SelectLanguage bị nháy khi đổi locale
      this.currentStep = STEPS.RULE;
      this.stateManager.setLocale(locale);

      // Fetch rule data cho màn Rule
      await this.fetchRule();
    },

    /**
     * Handle rule continue
     */
    async onRuleContinue() {
      // Fetch application data before moving to user information screen
      await this.fetchApplication();

      this.currentStep = STEPS.USER_INFORMATION;
    },

    /**
     * Handle form submission – gọi API đăng ký user
     * POST /api/v1/game/user/register
     */
    async onFormSubmitted(formData) {
      try {
        this.stateManager.setUserForm(formData);

        const isScript2 = this.stateManager.isScript2();
        const idEvent = Number(this.eventId) || this.eventId;

        const body = {
          name: formData.fullName || "",
          email: formData.email || "",
          phone: formData.phone || "",
          nationality: formData.nationality || "",
          linkFb: formData.linkFb || "",
          receive: true,
          id_event: idEvent,
        };

        if (isScript2 && formData.playCode !== undefined) {
          body.play_code = formData.playCode || "";
        }

        const response = await this.gameService.registerUser(body);

        if (response.code === 200) {
          const token = response.result?.token || response.message;
          if (token) {
            localStorage.setItem("user_token", token);
          }

          await this.fetchBackground();
          this.currentStep = STEPS.WHEEL;
        } else {
          this.$message?.error(response.message || "Đăng ký thất bại");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        this.$message?.error(
          "Đăng ký thất bại: " +
            (error.response?.data?.message || error.message)
        );
      }
    },

    /**
     * Handle spin complete
     */
    async onSpinComplete({ prize, winningCode }) {
      this.stateManager.setSelectedPrize(prize);
      this.stateManager.setWinningCode(winningCode);

      if (this.isScript1) {
        await this.fetchReceiveCode();
      }
      // Cả 2 kịch bản đều hiển thị modal kết quả dạng ReceiveCode
      this.currentStep = STEPS.RECEIVE_CODE;
    },

    /**
     * Handle receive code continue
     */
    async onReceiveCodeContinue() {
      // Fetch survey data before moving to finish screen
      await this.fetchSurvey();

      this.currentStep = STEPS.FINISH;
    },
  },
};
</script>

<style scoped>
.dynamic-lucky-page {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  position: relative;
}

.loading-container,
.error-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #4caf50;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error-container h2 {
  color: #d32f2f;
  font-size: 2rem;
}

.error-container p {
  color: #666;
  font-size: 1.1rem;
}

.error-container button {
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 12px 30px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.error-container button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
}
</style>
