<template>
  <div class="finish-container" :style="backgroundStyle">
    <div class="finish-stage">
      <div
        v-for="(item, index) in surveyItems.slice(0, 2)"
        :key="`floating-${index}`"
        class="survey-item survey-item--floating"
        :class="index === 0 ? 'survey-item--first' : 'survey-item--second'"
        @click="handleItemClick(item)"
      >
        <img
          :src="item.imageUrl"
          :alt="item.alt || `Survey ${index + 1}`"
          class="survey-image"
        />
      </div>

      <div v-if="surveyItems.length > 2" class="survey-grid">
        <div
          v-for="(item, index) in surveyItems.slice(2)"
          :key="`grid-${index}`"
          class="survey-item survey-item--grid"
          @click="handleItemClick(item)"
        >
          <img
            :src="item.imageUrl"
            :alt="item.alt || `Survey ${index + 3}`"
            class="survey-image"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FinishDynamic",
  props: {
    surveyData: {
      type: Object,
      default: () => ({}),
    },
    locale: {
      type: String,
      default: "vi",
    },
  },
  computed: {
    latestSurveyConfig() {
      const resultList = Array.isArray(this.surveyData?.result)
        ? this.surveyData.result
        : [];
      // Yêu cầu: luôn lấy phần tử cuối cùng trong result
      return resultList.length ? resultList[resultList.length - 1] : null;
    },
    localizedSurvey() {
      const surveyList = Array.isArray(this.latestSurveyConfig?.surveyList)
        ? this.latestSurveyConfig.surveyList
        : [];
      return (
        surveyList.find((item) => item?.locale === this.locale) ||
        surveyList[0] ||
        null
      );
    },
    backgroundStyle() {
      const imageUrls = Array.isArray(this.localizedSurvey?.backgroundImageUrl)
        ? this.localizedSurvey.backgroundImageUrl
        : [];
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

      return {
        background: "linear-gradient(135deg, #f8f8e8 0%, #e8f5e8 100%)",
      };
    },
    surveyItems() {
      const detailSurveyList = Array.isArray(
        this.localizedSurvey?.detailSurveyList
      )
        ? this.localizedSurvey.detailSurveyList
        : [];
      const isMobile =
        typeof window !== "undefined" && window.innerWidth <= 768;
      return detailSurveyList.map((item) => ({
        imageUrl: Array.isArray(item.imageUrl)
          ? item.imageUrl[isMobile ? 1 : 0] || item.imageUrl[0] || ""
          : item.imageUrl || "",
        linkUrl: item.linkUrl,
        alt: item.name || item.alt || "",
      }));
    },
  },
  methods: {
    handleItemClick(item) {
      if (item.linkUrl) {
        window.open(item.linkUrl, "_blank");
      }
    },
  },
};
</script>

<style scoped>
.finish-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  padding: 0;
  background: linear-gradient(135deg, #f8f8e8 0%, #e8f5e8 100%);
  overflow: hidden;
}

.finish-stage {
  position: relative;
  width: 100%;
  height: 100%;
}

.survey-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  max-width: 1200px;
  width: min(92vw, 1200px);
  margin: 20px auto 0;
  padding: 0 20px 20px;
  box-sizing: border-box;
}

.survey-item {
  cursor: pointer;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

.survey-item:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.survey-image {
  max-height: 300px;
  width: auto;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  display: block;
}

/* Hai phần tử đầu: định vị chính xác theo viewport */
.survey-item--floating {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 5;
}

/* Desktop >= 1024px */
.survey-item--first {
  top: 46%;
  left: 28%;
}

.survey-item--second {
  top: 70%;
  left: 70%;
}

.survey-item--grid {
  min-height: 120px;
}

/* Mobile/Tablet < 1024px */
@media (max-width: 1023px) {
  .survey-image {
    max-height: 100px;
  }

  .survey-item--first {
    top: 35%;
    left: 50%;
  }

  .survey-item--second {
    top: 75%;
    left: 50%;
  }
}

@media (max-width: 768px) {
  .survey-grid {
    grid-template-columns: 1fr;
    gap: 15px;
    margin-top: 10px;
    padding: 0 12px 12px;
  }

  .survey-item--grid {
    min-height: 110px;
  }
}
</style>
