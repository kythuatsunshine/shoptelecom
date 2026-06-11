<template>
  <div class="button-border-wrapper" @click="$emit('click')">
    <div class="button">{{ text }}</div>
  </div>
</template>

<script>
export default {
  name: "GradientButton",
  props: {
    text: {
      type: String,
      default: "Click Me",
    },
  },
};
</script>

<style scoped lang="scss">
.button-border-wrapper {
  padding: 1px 1px 1px 1px;
  background: linear-gradient(to right, #ffe201ff, #08a20eff);
  border-radius: 8px;
  border: none;

  .button {
    display: flex;
    justify-content: center;
    background: white;
    padding: 3px 20px;
    border-radius: 7px;
    color: #116c3b;
    font-family: "FSMagistralBold" !important;
    font-weight: 600;
    font-size: 17px;
    cursor: pointer;
    transition: 1s ease;
    &:hover{
      background: #116c3b !important;
      color: #fff !important;
    }
  }
}
.active{
  .button {
    background: #116c3b !important;
    color: #fff !important;
  }
}
</style>