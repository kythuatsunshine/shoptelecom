<template>
  <div class="supportItem" @click="rediectTo()">
    <div class="button-border-wrapper">
      <img class="icon" :src="icon" />
      <div class="button_support text-center" v-html=" $t(inbox)"></div>
    </div>
    <div class="header_support text-center" v-html=" $t(header)"></div>
    <div class="detail_support text-center"  v-html=" $t(detail)"></div>
    <div class="button_joint">{{ $t(buttonText) }}</div>
  </div>
</template>

<script>
export default {
  name: "GradientButton",
  props: {
    inbox: {
      type: String,
      default: "Click Me",
    },
    detail: {
      type: String,
      default: "Click Me",
    },
    header: {
      type: String,
      default: "Click Me",
    },
    buttonText: {
      type: String,
      default: "Click Me",
    },
    icon: {
      type: String,
      default: "/icons/noti.png",
    },
    urlRedirect: {
      type: String,
      default: "",
    },
    
  },
  methods:{
    rediectTo(){
      window.open(this.urlRedirect, "_blank");
    }
  }
};
</script>

<style scoped lang="scss">
.header_support{
    font-size: 20px;
     font-family: "FSMagistralBold" !important;
     margin-top: 15px;
}
.detail_support{
     font-family: "Robotos" !important;
     font-size: 16px;
      min-height: 60px;
}
.button_joint{
    font-size: 20px;
     font-family: "FSMagistralBold" !important;
     background-color: #116c3b;
     padding: 10px 10px;
     font-size: 20px;
     text-align: center;
     color: #fff;
     border-radius: 8px;
     max-width: 100%;
     margin-top: 15px;
     border: solid 1px #116c3b;
     transition: 1s ease;
     cursor: pointer;
     &:hover{
      background-color: #fff;
      color: #116c3b;
     }
}
.button-border-wrapper {
  padding: 2px 2px 2px 2px;
  background: linear-gradient(to right, #ffe201ff, #08a20eff);
  border-radius: 9px;
  border: none;
  width: 264px;
  position: relative;
  .icon {
    position: absolute;
    top: 10px;
    left: 25px;
    width: 30px;
  }
  .button_support {
    display: flex;
    justify-content: center;
    background: white;
    padding: 3px 20px;
    border-radius: 8px;
    color: #116c3b;
    font-family: "FSMagistralBold" !important;
    font-weight: 600;
    font-size: 20px;
    cursor: pointer;
    width: 260px;
    min-height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>