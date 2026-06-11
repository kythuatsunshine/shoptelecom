<template>
  <div class="v2-page">
    <div class="lang-switcher" v-if="step === 'info'">
      <button
        :class="{ active: currentLocale === 'vi' }"
        @click="changeLocale('vi')"
        title="Tiếng Việt"
      >
        <img
          class="flag"
          src="~assets/img/lucky/vietnam.png"
          alt="Tiếng Việt"
        />
      </button>
      <button
        :class="{ active: currentLocale === 'en' }"
        @click="changeLocale('en')"
        title="English"
      >
        <img class="flag" src="~assets/img/lucky/eng.png" alt="English" />
      </button>
    </div>
    <UserInformation
      v-show="step === 'info'"
      @form-submitted="onFormSubmitted"
    />
    <Wheel
      v-show="step === 'wheel'"
      @spin="onSpin"
      :prizes="awardData?.result?.awardList || []"
      :event-id="eventId"
    />
    <Finish
      v-show="step === 'finish'"
      :prize="selectedPrize"
      @continue="onContinue"
    />
  </div>
</template>

<script>
import UserInformation from "~/components/luckyV2/UserInformation.vue";
import Wheel from "~/components/luckyV2/Wheel.vue";
import Finish from "~/components/luckyV2/Finish.vue";

export default {
  name: "V2Index",
  layout: "blank",
  components: {
    UserInformation,
    Wheel,
    Finish,
  },
  data() {
    return {
      step: "info",
      userForm: {
        facebookName: "",
        customerId: "",
        email: "",
        rewardCode: "",
      },
      selectedPrize: null,
      eventId: null,
      awardData: null,
      isLoadingAward: false,
    };
  },
  computed: {
    currentLocale() {
      return (this.$i18n && this.$i18n.locale) || "vi";
    },
  },
  async mounted() {
    // Get event ID from query params and fetch award data
    await this.getEventFromQuery();
  },
  methods: {
    async getEventFromQuery() {
      try {
        // Get event ID from URL query parameters
        const urlParams = new URLSearchParams(window.location.search);
        this.eventId = urlParams.get("event");

        if (this.eventId) {
          console.log("Event ID from query:", this.eventId);
          await this.fetchAwardData();
        } else {
          console.warn("No event ID found in query parameters");
        }
      } catch (error) {
        console.error("Error getting event from query:", error);
      }
    },

    async fetchAwardData() {
      if (!this.eventId) return;

      this.isLoadingAward = true;
      try {
        const response = await this.$axios.get("api/v1/game/event/get-award", {
          params: {
            id_event: this.eventId,
          },
        });

        this.awardData = response.data;
        console.log("Award data fetched:", this.awardData);

        // Validate response structure
        if (this.awardData?.code === 200 && this.awardData?.result?.awardList) {
          console.log("Award list loaded:", this.awardData.result.awardList);
        } else {
          console.warn("Invalid award data structure:", this.awardData);
        }
      } catch (error) {
        console.error("Error fetching award data:", error);
        // You can show user-friendly error message here
      } finally {
        this.isLoadingAward = false;
      }
    },

    onFormSubmitted(formData) {
      this.userForm = { ...formData };
      this.step = "wheel";
    },
    onSpin(prize) {
      this.selectedPrize = prize;
      this.step = "finish";
    },
    onContinue() {
      // Reset to start over or navigate to another page
      this.step = "info";
      this.userForm = {
        facebookName: "",
        customerId: "",
        email: "",
        rewardCode: "",
      };
      this.selectedPrize = null;
    },
    changeLocale(code) {
      if (this.$i18n && typeof this.$i18n.setLocale === "function") {
        this.$i18n.setLocale(code);
      } else if (this.$i18n) {
        this.$i18n.locale = code;
      }
    },
  },
};
</script>

<style scoped>
.v2-page {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  position: relative;
}

/* Ensure all components are rendered but hidden (exclude the language switcher) */
.v2-page > :not(.lang-switcher) {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.3s ease-in-out;
}

.lang-switcher {
  position: fixed;
  top: 12px;
  right: 12px;
  z-index: 1001;
  display: flex;
  gap: 8px;
}

.lang-switcher button {
  background: #ffffffdd;
  border: 1px solid #ddd;
  border-radius: 50%;
  padding: 0;
  width: 40px;
  height: 40px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lang-switcher button.active {
  background: #4caf50;
  color: #fff;
  border-color: #4caf50;
}

.lang-switcher .flag {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}
</style>
