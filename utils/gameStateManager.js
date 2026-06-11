/**
 * Game State Manager
 * Quản lý state cho Event, Script, Locale
 */

export class GameStateManager {
  constructor() {
    this.state = {
      eventId: null,
      eventDetail: null,
      script: null,
      locale: "vi", // Default Vietnamese
      translations: {},
      userForm: {},
      selectedPrize: null,
      winningCode: null,
    };
  }

  /**
   * Initialize state với eventId
   */
  initialize(eventId) {
    this.state.eventId = eventId;
    // Detect locale from route
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      if (path.includes("/en")) {
        this.state.locale = "en";
      }
    }
  }

  /**
   * Set event detail
   */
  setEventDetail(detail) {
    this.state.eventDetail = detail;
  }

  /**
   * Set script
   */
  setScript(script) {
    this.state.script = script;
  }

  /**
   * Set locale
   */
  setLocale(locale) {
    this.state.locale = locale;
    // Update i18n if available
    if (typeof window !== "undefined" && window.$nuxt?.$i18n) {
      window.$nuxt.$i18n.locale = locale;
    }
  }

  /**
   * Set translations
   */
  setTranslations(translations) {
    this.state.translations = translations;
  }

  /**
   * Get translation by key
   */
  getTranslation(key, locale = null) {
    const loc = locale || this.state.locale;
    return this.state.translations[loc]?.[key] || key;
  }

  /**
   * Set user form data
   */
  setUserForm(formData) {
    this.state.userForm = { ...formData };
  }

  /**
   * Set selected prize
   */
  setSelectedPrize(prize) {
    this.state.selectedPrize = prize;
  }

  /**
   * Set winning code
   */
  setWinningCode(code) {
    this.state.winningCode = code;
  }

  /**
   * Get script name
   */
  getScriptName() {
    return this.state.script?.result?.name || null;
  }

  /**
   * Check if script is script 1
   */
  isScript1() {
    const scriptName = this.getScriptName();
    // Assuming script names are "script1" and "script2" or similar
    return scriptName && (scriptName.toLowerCase().includes("1") || scriptName.toLowerCase() === "script1");
  }

  /**
   * Check if script is script 2
   */
  isScript2() {
    const scriptName = this.getScriptName();
    return scriptName && (scriptName.toLowerCase().includes("2") || scriptName.toLowerCase() === "script2");
  }

  /**
   * Get awards list from event detail
   */
  getAwards() {
    return this.state.eventDetail?.result?.awardList || [];
  }

  /**
   * Get supported locales
   */
  getSupportedLocales() {
    return this.state.eventDetail?.result?.locales || ["vi", "en"];
  }

  /**
   * Get background image URL based on device type
   */
  getBackgroundImage(imageUrls) {
    if (!imageUrls || !Array.isArray(imageUrls)) return null;
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;
    return imageUrls[isMobile ? 1 : 0] || imageUrls[0];
  }

  /**
   * Reset state
   */
  reset() {
    this.state = {
      eventId: this.state.eventId, // Keep eventId
      eventDetail: null,
      script: null,
      locale: "vi",
      translations: {},
      userForm: {},
      selectedPrize: null,
      winningCode: null,
    };
  }

  /**
   * Get current state
   */
  getState() {
    return { ...this.state };
  }
}

