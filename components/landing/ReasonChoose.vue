<template>
  <div class="reasonChoose">
    <div class="container">
      <div class="header">
        <h1 class="header_h1">{{ $t("landing.reason.lead1") }}</h1>
        <h1 class="header_h1">{{ $t("landing.reason.lead2") }}</h1>
      </div>
      <div class="function">
        <div class="row justify-content-center" style="width: 100%">
          <div class="feature col-6 col-lg-3 borderFirst">
            <img src="~assets/image/landing/speed.png" />
            <p class="head" v-html="$t('landing.reason.speed_head')"></p>
            <p class="detail">{{ $t("landing.reason.speed_content") }}</p>
          </div>
          <div class="feature col-6 col-lg-3 borderLast">
            <img src="~assets/image/landing/expense.png" />
            <p class="head" v-html="$t('landing.reason.expense_head')"></p>
            <p class="detail">{{ $t("landing.reason.expense_content") }}</p>
          </div>
          <div class="feature col-6 col-lg-3 borderFirst">
            <img src="~assets/image/landing/language.png" />
            <p class="head" v-html="$t('landing.reason.language_head')"></p>
            <p class="detail">{{ $t("landing.reason.language_content") }}</p>
          </div>
          <div class="feature col-6 col-lg-3">
            <img src="~assets/image/landing/regiseasy.png" />
            <p class="head" v-html="$t('landing.reason.regiseasy_head')"></p>
            <p class="detail">{{ $t("landing.reason.regiseasy_content") }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
</script>

