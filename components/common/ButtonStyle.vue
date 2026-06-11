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
  padding: 2px 2px 2px 2px;
  background: linear-gradient(to right, #ffe201ff, #08a20eff);
  border-bottom-right-radius: 12px;
  border-top-right-radius: 12px;
  border-top-left-radius: 12px;
  border: none;
 
  &:hover{
    background: none;
  }
  .button {
    display: flex;
    justify-content: center;
    background-color: white;
    padding: 3px 20px;
    border-bottom-right-radius: 10px;
    border-top-right-radius: 10px;
    border-top-left-radius: 10px;
    color: #116c3b;
    font-family: "FSMagistral" !important;
    font-weight: 600;
    font-size: 17px;
    z-index: 10;
    cursor: pointer;
    transition: background-color 1s ease;
    &:hover {
      background-color: #116c3b;
      color: #fff;
    }
    &:before {
      content: "";
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background-color: #116c3b; /* Màu khi hover */
      transition: left 1s ease;
      z-index: -1;
    }
    &:hover::before {
      left: 0;
    }
  }
}
</style>