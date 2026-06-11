<template>
  <div>
    <div class="container">
      <banner-child
        :text="'contact.contactSunshine'"
        :text2="'contact.detailContactSunshine'"
      ></banner-child>
    </div>
    <div class="contact">
      <div class="container">
        <div class="header">
          <h1 class="header_h1">{{ $t("contact.send_contact") }}</h1>
        </div>
        <div class="formContact">
          <div class="row">
            <form class="col-md-7">
              <div class="row">
                <div class="mb-3 col-md-6">
                  <input
                    v-model="form.name"
                    class="form-control"
                    id="name"
                    :placeholder="$t('form.name')"
                  />
                </div>
                <div class="mb-3 col-md-6">
                  <input
                    v-model="form.phone"
                    class="form-control"
                    id="phone"
                    :placeholder="$t('form.phone')"
                  />
                </div>
              </div>
              <div class="row">
                 <div class="mb-3 col-md-12">
                  <input
                    v-model="form.email"
                    class="form-control"
                    id="email"
                    :placeholder="$t('form.email')"
                  />
                </div>
              </div>
              <div class="row">
                 <div class="mb-3 col-md-12">
                  <textarea 
                    v-model="form.email"
                    class="form-control"
                     rows="4"
                    :placeholder="$t('form.content')"
                  ></textarea>
                </div>
              </div>
              <button-style style="width:250px; float:right; margin-bottom:10px" text='Gửi đi'></button-style>
            </form>
            <div class="col-md-5">
              <img style="max-width:100%;border-radius:10px" src="~/assets/image/contact.png">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="support">
        <div class="container">
           <div class="header">
          <h1 class="header_h1">{{ $t("contact.support") }}</h1>
         </div>
          <div class="row">
            <div class="col-sm-6 col-lg-6 col-xl-3" style="display:flex;justify-content:center">
              <support-item :inbox="'contact.chanel_noti'" :header="'contact.header_noti'" :detail="'contact.detail_noti'" :buttonText="'contact.button_noti'" :urlRedirect="'https://www.messenger.com/channel/SUNSHINE.HOME.PAGE'"></support-item>
            </div>
              <div class="col-sm-6 col-lg-6 col-xl-3" style="display:flex;justify-content:center">
              <support-item :inbox="'contact.multiple'" :header="'contact.header_multiple'" :detail="'contact.detail_multiple'" :buttonText="'contact.button_multiple'" :icon="'/icons/language.png'" :urlRedirect="'http://m.me/103282188790172'"></support-item>
            </div>
              <div class="col-sm-6 col-lg-6 col-xl-3" style="display:flex;justify-content:center">
              <support-item :inbox="'contact.vietnam'" :header="'contact.header_vi'" :detail="'contact.detail_vi'" :buttonText="'contact.button_vi'" :icon="'/icons/language.png'"  :urlRedirect="'http://m.me/104871722193726'"></support-item>
            </div>
              <div class="col-sm-6 col-lg-6 col-xl-3" style="display:flex;justify-content:center">
              <support-item :inbox="'contact.english'" :header="'contact.header_en'" :detail="'contact.detail_en'" :buttonText="'contact.button_en'" :icon="'/icons/language.png'"  :urlRedirect="'http://m.me/104662379040531'"></support-item>
            </div>
          </div>
        </div>
    </div>
  </div>
</template>

<script>
import BannerChild from "../components/common/BannerChild.vue";
import ButtonStyle from '../components/common/ButtonStyle.vue';
import SupportItem from '../components/contact/SupportItem.vue';

export default {
  components: { BannerChild, ButtonStyle, SupportItem },
  data() {
    return {
      form: {},
    };
  },
};
</script>

<style>
</style>