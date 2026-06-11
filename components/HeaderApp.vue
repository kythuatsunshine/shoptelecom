<template>
  <header class="header">
    <b-navbar toggleable="lg">
      <b-container>
        <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
        <b-navbar-brand href="/" class="mr-auto">
          <img src="/logo.png" alt="Logo" class="logo" height="40" />
        </b-navbar-brand>

        <b-collapse id="nav-collapse" is-nav>
          <!-- Menu chính giữa với đa ngôn ngữ -->
          <b-navbar-nav class="mx-auto main-menu">
            <b-nav-item class="childMenu" :to="localePath('/')" exact>{{
              $t("menu.home")
            }}</b-nav-item>
            <b-nav-item class="childMenu" :to="localePath('/about')">{{
              $t("menu.about")
            }}</b-nav-item>
                   <b-nav-item class="childMenu" :to="localePath('/products')">{{
              $t("menu.products")
            }}</b-nav-item>
            <b-nav-item class="childMenu" :to="localePath('/rules')">{{
              $t("menu.rules")
            }}</b-nav-item>
            <b-nav-item class="childMenu" :to="localePath('/contact')">{{
              $t("menu.contact")
            }}</b-nav-item>
            <b-nav-item class="childMenu" :to="localePath('/clause')">{{
              $t("menu.clause")
            }}</b-nav-item>
          </b-navbar-nav>

          <!-- Dropdown ngôn ngữ -->
          <b-navbar-nav class="ml-auto">
            <b-nav-item-dropdown
              class="childMenu"
              right
            >
            <template #button-content>
            <img
            :src="`/icons/${currentLanguage.code}.png`"
              style="width: 30px; height: 30px;"
            />
          </template>
              <b-dropdown-item
                v-for="lang in availableLanguages"
                :key="lang.code"
                @click="changeLanguage(lang.code)"
                :active="$i18n.locale === lang.code"
              >
                <img class="childMenu" :src="`/icons/${lang.code}.png`">
                <!-- {{ lang.name }} -->
              </b-dropdown-item>
            </b-nav-item-dropdown>
          </b-navbar-nav>
        </b-collapse>
      </b-container>
    </b-navbar>
  </header>
</template>

<script>
export default {
  name: "AppHeader",
  computed: {
    availableLanguages() {
      return this.$i18n.locales.filter(
        (lang) => lang.code !== this.$i18n.locale
      );
    },
    currentLanguage() {
      return this.$i18n.locales.find((lang) => lang.code === this.$i18n.locale);
    },
  },
  methods: {
    changeLanguage(langCode) {
      this.$i18n.setLocale(langCode);
      localStorage.setItem("userLanguage", langCode);
    },
  },
  mounted() {
    const savedLang = localStorage.getItem("userLanguage");
    console.log(this.$i18n.locale)
    if (savedLang) {
      this.$i18n.setLocale(savedLang);
    }
  },
};
</script>
