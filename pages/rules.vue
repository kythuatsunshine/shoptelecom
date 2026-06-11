<template>
  <div>
    <div class="container">
      <banner-child
        :text="'rule.ruleSunshine'"
        :text2="'rule.detailSunshine'"
      ></banner-child>
      <div class="bannerChildMobile">
        <div class="content">{{ $t("rule.ruleSunshine") }}</div>
        <div class="contentsecond">{{ $t("rule.detailSunshine") }}</div>
      </div>
    </div>
    <div class="rules">
      <div class="container">
        <div class="section">
          <div class="header">1. {{ $t("rule.section.company_info") }}</div>
          <div class="content">
            {{ $t("rule.section.company_name") }}: SUNSHINE Co., Ltd.
          </div>
          <div class="content">
            {{ $t("rule.section.ceo") }}: Pham Dinh Thuong
          </div>
          <div class="content">
            {{ $t("rule.section.address") }}: 5F, Hanami Dai 3 Building, 1-2-14
            Tsukagoshi, Warabi-shi, Saitama 335-0002, Japan
          </div>
          <div class="content">
            {{ $t("rule.section.phone") }}: 048-420-6088
          </div>
          <div class="content">
            {{ $t("rule.section.email") }}: sunny.sp.japan@gmail.com
          </div>
          <div class="content">
            {{ $t("rule.section.website") }}: https://sunshine-jp.net
          </div>
        </div>
        <div class="section">
          <div class="header">2. {{ $t("rule.section.method_pay") }}</div>
          <div class="content">{{ $t("rule.section.cod") }}</div>
          <div class="content">{{ $t("rule.section.bank_transfer") }}</div>
          <div class="content_bold">{{ $t("rule.section.fee_add") }}</div>
          <div class="content">{{ $t("rule.section.ship") }}</div>
          <div class="content_bold">{{ $t("rule.section.min") }}</div>
          <div class="content">{{ $t("rule.section.approve") }}</div>
        </div>
        <div class="section">
          <div class="header">3. {{ $t("rule.section.deadline_pay") }}</div>
          <div class="content_bold">{{ $t("rule.section.advance_pay") }}</div>
          <div class="content">{{ $t("rule.section.cod_pay") }}</div>
          <div class="content_bold">{{ $t("rule.section.pay_orther") }}</div>
          <div class="content">{{ $t("rule.section.rule_pay_orther") }}</div>
          <div class="content_bold">{{ $t("rule.section.deadline_pay") }}</div>
          <div class="content">
            {{ $t("rule.section.rule_deadline_pay_1") }}
          </div>
          <div class="content">
            {{ $t("rule.section.rule_deadline_pay_2") }}
          </div>
          <div class="content">
            {{ $t("rule.section.rule_deadline_pay_3") }}
          </div>
        </div>
        <div class="section">
          <div class="header">4. {{ $t("rule.section.method_receive") }}</div>
          <div class="content_bold">{{ $t("rule.section.procedure") }}</div>
          <div class="content">{{ $t("rule.section.rule_procedure") }}</div>
        </div>
        <div class="section">
          <div class="header">5. {{ $t("rule.section.rule_return") }}</div>
          <div class="content_bold">a.{{ $t("rule.section.object") }}</div>
          <div class="content_bold">{{ $t("rule.section.approve_when") }}:</div>
          <div class="content">{{ $t("rule.section.rule_return_1") }}</div>
          <div class="content">{{ $t("rule.section.rule_return_2") }}</div>
          <div class="content_bold">
            b. {{ $t("rule.section.time_return") }}
          </div>
          <div class="content_bold">{{ $t("rule.section.time_require") }}</div>
          <div class="content">{{ $t("rule.section.rule_time_require") }}</div>
          <div class="content_bold">
            c. {{ $t("rule.section.method_return") }}
          </div>
          <div class="content">
            {{ $t("rule.section.method_return_step1") }}
          </div>
          <div class="content">
            {{ $t("rule.section.method_return_step2") }}
          </div>
          <div class="content">
            {{ $t("rule.section.method_return_step3") }}
          </div>
        </div>
        <div class="section">
          <div class="header">6. {{ $t("rule.section.contact") }}</div>
          <div class="content_bold">a.{{ $t("rule.section.object") }}</div>
          <div class="content">{{ $t("rule.section.contact_1") }}</div>
          <div class="content">{{ $t("rule.section.contact_2") }}</div>
          <div class="content">{{ $t("rule.section.contact_3") }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BannerChild from "../components/common/BannerChild.vue";
export default {
  components: { BannerChild },
};
</script>

<style>
</style>