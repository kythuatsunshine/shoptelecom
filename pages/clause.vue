<template>
  <div>
    <div class="about">
      <div class="container">
        </br>
        <div class="header">
          <h1 class="header_h1">
            {{ $t('clause.clause_title') }}
          </h1>
        </div>
        </br>
        <div class="body">
    <!-- 1. GIỚI THIỆU (bạn đã có) -->
    <div>
      <h5 class="header_h2">{{ $t('clause.introduction.title') }}</h5>
      <p class="body_p" v-html="$t('clause.introduction.content')"></p>
    </div>

    <!-- 2. LOẠI DỮ LIỆU CÁ NHÂN ĐƯỢC XỬ LÝ -->
    <div>
      <h5 class="header_h2">{{ $t('clause.personal_data_types.title') }}</h5>
      <p class="body_p" v-html="$t('clause.personal_data_types.intro')"></p>

      <div class="mt-2">
        <p class="body_p" v-html="$t('clause.personal_data_types.basic.title')"></p>
        <div class="body_p" v-html="$t('clause.personal_data_types.basic.list')"></div>
      </div>

      <div class="mt-2">
        <p class="body_p" v-html="$t('clause.personal_data_types.sensitive.title')"></p>
        <div class="body_p" v-html="$t('clause.personal_data_types.sensitive.content')"></div>
      </div>
    </div>

    <!-- 3. CÁCH THỨC THU THẬP DỮ LIỆU CÁ NHÂN -->
    <div>
      <h5 class="header_h2">{{ $t('clause.collection_methods.title') }}</h5>
      <p class="body_p" v-html="$t('clause.collection_methods.intro')"></p>
      <div class="body_p" v-html="$t('clause.collection_methods.list')"></div>
      <p class="body_p" v-html="$t('clause.collection_methods.third_party_note')"></p>
    </div>

    <!-- 4. MỤC ĐÍCH XỬ LÝ DỮ LIỆU CÁ NHÂN -->
    <div>
      <h5 class="header_h2">{{ $t('clause.processing_purposes.title') }}</h5>
      <p class="body_p" v-html="$t('clause.processing_purposes.intro')"></p>
      <div class="body_p" v-html="$t('clause.processing_purposes.list')"></div>
      <p class="body_p" v-html="$t('clause.processing_purposes.opt_out')"></p>
    </div>

    <!-- 5. TỔ CHỨC, CÁ NHÂN ĐƯỢC XỬ LÝ DỮ LIỆU -->
    <div>
      <h5 class="header_h2">{{ $t('clause.processors.title') }}</h5>
      <p class="body_p" v-html="$t('clause.processors.intro')"></p>
      <div class="body_p" v-html="$t('clause.processors.list')"></div>
      <p class="body_p" v-html="$t('clause.processors.commitment')"></p>
    </div>

    <!-- 6. THỜI GIAN LƯU TRỮ VÀ BẢO MẬT -->
    <div>
      <h5 class="header_h2">{{ $t('clause.retention_and_security.title') }}</h5>
      <p class="body_p" v-html="$t('clause.retention_and_security.storage')"></p>
      <p class="body_p" v-html="$t('clause.retention_and_security.security')"></p>
      <p class="body_p" v-html="$t('clause.retention_and_security.no_trade')"></p>
    </div>

    <!-- 7. RỦI RO BẢO MẬT & MIỄN TRỪ TRÁCH NHIỆM -->
    <div>
      <h5 class="header_h2">{{ $t('clause.risks_and_disclaimer.title') }}</h5>
      <div class="body_p" v-html="$t('clause.risks_and_disclaimer.content')"></div>
    </div>

    <!-- 8. QUYỀN CỦA KHÁCH HÀNG -->
    <div>
      <h5 class="header_h2">{{ $t('clause.data_subject_rights.title') }}</h5>
      <p class="body_p" v-html="$t('clause.data_subject_rights.intro')"></p>
      <div class="body_p" v-html="$t('clause.data_subject_rights.list')"></div>
      <p class="body_p" v-html="$t('clause.data_subject_rights.note')"></p>
    </div>

    <!-- 9. NGHĨA VỤ CỦA KHÁCH HÀNG -->
    <div>
      <h5 class="header_h2">{{ $t('clause.customer_obligations.title') }}</h5>
      <p class="body_p" v-html="$t('clause.customer_obligations.intro')"></p>
      <div class="body_p" v-html="$t('clause.customer_obligations.list')"></div>
    </div>

    <!-- 10. SỰ ĐỒNG Ý & RÚT LẠI SỰ ĐỒNG Ý -->
    <div>
      <h5 class="header_h2">{{ $t('clause.consent_withdrawal.title') }}</h5>

      <p class="body_p" v-html="$t('clause.consent_withdrawal.consent')"></p>

      <p class="body_p" v-html="$t('clause.consent_withdrawal.before_use_intro')"></p>
      <div class="body_p" v-html="$t('clause.consent_withdrawal.before_use_list')"></div>

      <p class="body_p" v-html="$t('clause.consent_withdrawal.after_understand')"></p>

      <p class="body_p" v-html="$t('clause.consent_withdrawal.withdrawal_intro')"></p>
      <div class="body_p" v-html="$t('clause.consent_withdrawal.withdrawal_list')"></div>

      <p class="body_p" v-html="$t('clause.consent_withdrawal.no_consent_title')"></p>
      <p class="body_p" v-html="$t('clause.consent_withdrawal.no_consent_intro')"></p>
      <div class="body_p" v-html="$t('clause.consent_withdrawal.no_consent_list')"></div>
      <p class="body_p" v-html="$t('clause.consent_withdrawal.no_consent_note')"></p>
    </div>

    <!-- 11. COOKIE -->
    <div>
      <h5 class="header_h2">{{ $t('clause.cookies.title') }}</h5>
      <div class="body_p" v-html="$t('clause.cookies.content')"></div>
    </div>

    <!-- 12. GIỚI HẠN ĐỘ TUỔI -->
    <div>
      <h5 class="header_h2">{{ $t('clause.age_limit.title') }}</h5>
      <p class="body_p" v-html="$t('clause.age_limit.content')"></p>
    </div>

    <!-- 13. GDPR -->
    <div>
      <h5 class="header_h2">{{ $t('clause.gdpr.title') }}</h5>
      <div class="body_p" v-html="$t('clause.gdpr.content')"></div>
    </div>

    <!-- THÔNG TIN LIÊN HỆ -->
    <!-- <div>
      <h5 class="header_h2">{{ $t('clause.contact.title') }}</h5>
      <p class="body_p" v-html="$t('clause.contact.intro')"></p>

      <div class="mt-2">
        <p class="body_p" v-html="$t('clause.contact.vietnam_office.title')"></p>
        <div class="body_p" v-html="$t('clause.contact.vietnam_office.list')"></div>
      </div>

      <div class="mt-2">
        <p class="body_p" v-html="$t('clause.contact.japan_office.title')"></p>
        <div class="body_p" v-html="$t('clause.contact.japan_office.list')"></div>
      </div>

      <p class="body_p" v-html="$t('clause.contact.closing')"></p>
    </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
</script>

<style scoped>
  p{
    font-family: "Robotos" !important;
  }
</style>