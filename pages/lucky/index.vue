<template>

  <body class="lucky_body" v-loading="loading" element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(0, 0, 0, 0.8)">
    <div class="lang_info" v-if="step == 'LANG'">
      <Language @changeLang="changeLang"></Language>
    </div>
    <div class="lang_info" v-if="step == 'RULES'">
      <Rules @startLucky="step = 'REGIS'"></Rules>
    </div>
    <div class="lang_info" v-if="step == 'REGIS'">
      <Regis @register="register"></Regis>
    </div>
    <div class="lucky_survey" id="lucky_survey" v-show="step == 'LUCKY'">
      <!-- <div class="wrapper" v-if="isMobile">
        <section id="luckywheel"
          :style="{ width: size + 'px', height: size + 'px', marginTop: margin, marginLeft: marginLeft }"
          class="hc-luckywheel">
          <div class="hc-luckywheel-container">
            <canvas class="hc-luckywheel-canvas" :width="size" :height="size">Vòng Xoay May Mắn</canvas>
          </div>
          <a class="hc-luckywheel-btn" :style="{ width: widthBtn, height: widthBtn, top: positionBtn, left: positionBtn }"
            href="javascript:;">{{ $t("start") }}</a>
        </section>
      </div> -->
      <div>
        <section  id="luckywheel"
          :style="{ width: size + 'px', height: size + 'px', marginTop: margin  + 'px', marginLeft: marginLeft + 'px' }"
          class="hc-luckywheel">
          <div class="hc-luckywheel-container">
            <canvas class="hc-luckywheel-canvas" :width="size" :height="size">Vòng Xoay May Mắn</canvas>
          </div>
          <a class="hc-luckywheel-btn" :style="{ width: widthBtn, height: widthBtn, top: positionBtn, left: positionBtn }"
            href="javascript:;">{{ $t("start") }}</a>
        </section>
        <div class="wrapper"  :style="{ width: size +45 + 'px', height: size+45 + 'px', marginTop: margin -25  + 'px', marginLeft: marginLeft-25 + 'px' }"></div>
    </div>
    </div>
    <div class="win" v-if="step == 'WIN'">
      <div class="nameLucky">{{ nameLucky }}</div>
    </div>
    <div class="contact" v-if="step == 'CONTACT'">
      <Contact :code="code" :lang="currentLang" :nameLucky="nameLucky"></Contact>
    </div>
  </body>
</template>
<script>
import Swal from "sweetalert";
import { countries } from "~/constants/nations";
import showAward from "~/components/modal/showAward";
import { mapState } from "vuex";
import Language from "~/components/lucky/Language.vue";
import Rules from "~/components/lucky/Rules.vue";
import Regis from "~/components/lucky/Regis.vue";
import Contact from "~/components/lucky/Contact.vue";
export default {
  layout: "blank",
  components: { showAward, Language, Rules, Regis, Contact },
  data() {
    return {
      // step: "LANG",
      step: "LUCKY",
      loading: false,
      form: {
        name: "",
        email: "",
        phone: "",
        linkFb: "",
        nationality: "",
        id_event: 1,
        title_award: "",
      },
      nations: countries,
      dialogLucky: true,
      notify: false,
      size: 400,
      margin: 0,
      positionBtn: "210px",
      widthBtn: "80px",
      marginLeft: 0,
      code: '',
      rules: {
        name: [
          { required: true, message: "Vui lòng nhập họ tên", trigger: "blur" },
        ],
        email: [
          { required: true, message: "Vui lòng nhập email", trigger: "blur" },
        ],
        nationality: [
          {
            required: true,
            message: "Vui lòng chọn quốc gia",
            trigger: "blur",
          },
        ],
      },
      prizes: [],
      isPercentage: false,
      lang: "Việt nam",
      currentLang:'vi',
      listLang: {
        vi: "Việt nam",
        en: "English",
        jp: "Japan",
      },
      token: "",
      nameLucky: 'Điều hòa nhiệt độ 2 chiều',
      isMobile: false
    };
  },
  watch: {
    prizes: {
      handler: function (val, oldVal) {
        console.log("a thing changed");
      },
      deep: true,
    },
  },
  computed: {
    ...mapState({
      currentStep: (state) => state.step.currentStep,
    }),
  },
  
  mounted() {
    if (this.currentStep) {
      this.step = this.currentStep;
    }
    this.setStyle()
  },
  methods: {
    setStyle() {
    const width = window.innerWidth
    const height =window.innerHeight
    if (width < 768) {
      this.isMobile = true
      // const navbar = document.getElementById("navbar");
      // const navbarHeight = navbar.offsetHeight;
      // console.log(navbarHeight)
      this.size = width - 90
      //250 là độ rộng, 55 là độ dài của thanh điều hướng điện thoại
      this.margin = -(this.size) / 2 + 60
      this.marginLeft = -(this.size) / 2
      this.positionBtn = (this.size - 80) / 2 + 'px'
      this.widthBtn = '80px'
      // document.getByid('luckywheel')
      // document.getByClass('hc-luckywheel-btn')
    } else {
      this.margin = -this.size / 2
      this.marginLeft = -this.size / 2
      this.positionBtn = (this.size - 80) / 2 + 'px'
      this.widthBtn = '80px'
      document.getElementById('lucky_survey').style.height = height+'px';
      // document.getElementById('lucky_survey').style.backgroundImage = "url("+"/images/lucky_survey/web_vi.png"+")";
    }
    
    const $this = this;
    var id_event = this.$route.query.event;
    if (id_event) {
      this.$axios
        .get("api/v1/game/event/detail", { params: { id_event: id_event } })
        .then((response) => {
          if (response.data.code == 200) {
            $this.title_award = response.data.result.title_award;
            $this.updateTitle();
            response.data.result.awardList.forEach((item) => {
              $this.prizes.push({ id: item.id, text: item.name });
            });
            // $this.init();
          } else {
            $this.notify = true;
            $this.dialogLucky = false;
          }
        })
        .catch((e) => {
          $this.notify = true;
          $this.dialogLucky = false;
        });
    } else {
      this.notify = true;
      this.dialogLucky = false;
    }
  },
    checkLoginState() {
      FB.getLoginStatus((response) => {
        console.log(response);
        if (response.status === "connected") {
          FB.api("/me", { fields: "id,name,email" }, (user) => {
            console.log("setUser", user);
          });
        } else {
          console.log("setUser", null);
        }
      });
    },
    changeLang(command) {
      const $this = this;
      this.currentLang = command
      this.lang = this.listLang[command];
      this.step = "RULES"
      this.$store.commit("step/currentStep", "RULES");
      this.$i18n.setLocale(command);
     if(this.isMobile){
      const urlBgr = '/images/lucky_survey/mb_'+command+ '.png'
      document.getElementById('lucky_survey').style.backgroundImage = "url("+urlBgr+")";
     }else{
      const urlBgr = '/images/lucky_survey/web_'+command+ '.png'
      document.getElementById('lucky_survey').style.backgroundImage = "url("+urlBgr+")";
     }
    },
    init() {
      const $this = this;
      if (!this.prizes.length) {
        return;
      }
      hcLuckywheel.init({
        id: "luckywheel",
        size: $this.size,
        config: function (callback) {
          callback && callback($this.prizes);
        },
        mode: true,
        getPrize: async function (callback) {
          var rand = await $this.randomIndex($this.prizes);
          var chances = rand;
          if (rand !== null) {
            callback && callback([rand, chances]);
          }
        },
        gotBack: function (data) {
          if (data == null) {
            // Swal("Chương trình kết thúc", "Đã hết phần thưởng", "error");
          } else {
            // Swal("Đã trúng giải", data, "success");
            $this.nameLucky = data

            setTimeout(() => {
              $this.step = "WIN"
            }, 3000)
            setTimeout(() => {
              $this.step = "CONTACT"
            }, 7000)
          }
        },
      });
    },

    register(token) {
      this.token = token;
      this.step = "LUCKY";
      this.init()
    },
    async randomIndex() {
      const $this = this;
      var prize = null;
      if ($this.token && !this.loading) {
        this.loading = true
        await this.$axios
          .get("api/v1/game/user/play", {
            params: {
              token: $this.token,
            },
          })
          .then((response) => {
            $this.loading = false
            if (response.data.result.id_award == "end of turn") {
              Swal("Bạn đã hết lượt quay", "", "error");
            } else if (response.data.result.id_award == "User not exits") {
              $this.step = 'REGIS';
            } else {
              var id = response.data.result.id_award ;
              $this.code = response.data.result.winning_code;
              $this.prizes.forEach((element, index) => {
                if (element.id == id) {
                  prize = index;
                }
              });
            }
          }).catch(() => {
            $this.loading = false
          });
      } else {
        // $this.step = 'REGIS';
      }
      console.log(prize);
      return prize;
    },
    showModal() { },
    updateTitle() {
      // Cập nhật title
      document.title = this.title_award;


     const metaDescription = document.createElement("meta");
      metaDescription.setAttribute('property', 'og:title');
      metaDescription.setAttribute('content', this.title_award);
      document.head.appendChild(metaDescription);


      var base_url = window.location.origin;
      const metaOgImage = document.createElement('meta');
      metaOgImage.setAttribute('property', 'og:image');
      metaOgImage.setAttribute('content', base_url + '/lucky.png');
      // Gắn thẻ meta vào <head>
      document.head.appendChild(metaOgImage);

      // Tùy chọn: Thêm og:image:alt
      const metaOgImageAlt = document.createElement('meta');
      metaOgImageAlt.setAttribute('property', 'og:image:alt');
      metaOgImageAlt.setAttribute('content', 'Vòng quay may mắn');
      document.head.appendChild(metaOgImageAlt);
    },
  },
};
</script>
<style>
.el-dropdown-link {
  color: #fff;
}
</style>
