<template>
  <div class="select-language-container" :style="backgroundStyle">
    <div class="language-form">
      <h1 v-if="currentTitle" class="language-title">
        {{ currentTitle }}
      </h1>
      <div
        v-for="locale in supportedLocales"
        :key="locale"
        class="language-button-wrapper"
      >
        <button
          class="language-button"
          @click="selectLanguage(locale)"
          :class="{ active: currentLocale === locale }"
        >
          <img
            v-if="getLocaleFlag(locale)"
            :src="getLocaleFlag(locale)"
            :alt="getLocaleName(locale)"
            class="flag-icon"
          />
          <span class="language-name">{{ getLocaleName(locale) }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SelectLanguage",
  props: {
    translationData: {
      type: [Array, Object],
      default: () => [],
    },
    supportedLocales: {
      type: Array,
      default: () => ["vi", "en"],
    },
    currentLocale: {
      type: String,
      default: "vi",
    },
  },
  computed: {
    backgroundStyle() {
      const imageUrls =
        this.selectedTranslation?.backgroundImageUrl || [];
      const isMobile = window.innerWidth <= 768;
      const imageUrl = imageUrls[isMobile ? 1 : 0] || imageUrls[0];

      if (imageUrl) {
        return {
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        };
      }

      // Fallback to default based on locale
      return {
        backgroundImage: this.currentLocale === "en"
          ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      };
    },
    translationsArray() {
      if (Array.isArray(this.translationData)) {
        return this.translationData;
      }
      // Trường hợp cũ: translationData là object có result là mảng
      if (Array.isArray(this.translationData?.result)) {
        return this.translationData.result;
      }
      return [];
    },
    selectedTranslation() {
      const list = this.translationsArray;
      if (!list.length) return null;
      const found = list.find((item) => item.locale === this.currentLocale);
      return found || list[0];
    },
    currentTitle() {
      return this.selectedTranslation?.content || "";
    },
  },
  methods: {
    selectLanguage(locale) {
      this.$emit("language-selected", locale);
    },
    getLocaleName(locale) {
      // Hiển thị tên ngôn ngữ trên nút bấm
      return locale === "vi" ? "Tiếng Việt" : "English";
    },
    getLocaleFlag(locale) {
      // Get flag image from translation data or use default
      const flagUrl =
        this.translationData?.result?.locales?.[locale]?.flagImageUrl;
      if (flagUrl) return flagUrl;

      // Fallback to default flags
      if (locale === "vi") {
        return require("~/assets/img/lucky/vietnam.png");
      } else if (locale === "en") {
        return require("~/assets/img/lucky/eng.png");
      }
      return null;
    },
  },
};
</script>

<style scoped>
.select-language-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.language-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  z-index: 10;
  background: rgba(255, 255, 255, 0.95);
  padding: 28px 32px;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  min-width: 280px;
  max-width: 420px;
  width: 100%;
  box-sizing: border-box;
}

.language-title {
  font-size: 1.4rem;
  font-weight: 800;
  text-align: center;
  margin: 0 0 8px 0;
  color: #2d5a2d;
}

.language-button-wrapper {
  width: 100%;
}

.language-button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 12px 24px;
  background: #ffffff;
  border: 3px solid #e0e0e0;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.language-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  border-color: #4caf50;
}

.language-button.active {
  background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
  color: #fff;
  border-color: #4caf50;
  box-shadow: 0 4px 16px rgba(76, 175, 80, 0.3);
}

.flag-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.language-name {
  font-weight: 700;
}

@media (max-width: 768px) {
  .language-form {
    padding: 24px 20px;
    min-width: auto;
    max-width: 90%;
  }

  .language-button {
    padding: 10px 20px;
    font-size: 1rem;
  }

  .flag-icon {
    width: 35px;
    height: 35px;
  }
}

@media (max-width: 480px) {
  .select-language-container {
    padding: 0 16px;
    box-sizing: border-box;
  }

  .language-form {
    padding: 20px 16px;
    max-width: 100%;
  }

  .language-title {
    font-size: 1.2rem;
    margin-bottom: 6px;
  }

  .language-button {
    padding: 10px 16px;
    font-size: 0.95rem;
  }
}
</style>

