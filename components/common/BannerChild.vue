<template>
  <div class="bannerChild">
      <div class="content">{{ $t(text) }}</div>
      <div class="contentsecond">{{ $t(text2) }}</div>
  </div>
</template>

<script>
export default {
  props: {
    text:{type: String, default:""},
    text2:{type: String, default:""}
  },
  data() {
    return {
        
      }
    }
  }
</script>

<style>

</style>