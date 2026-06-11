<template>
  <div>
    <el-dialog
      :visible.sync="show"
      width="30%"
      center
    >
     <div> Chúc mừng bạn đã trúng giải thưởng</div>
     <div> {{  text}}</div>
     <el-button @click="shareFacebook">chia sẻ Facebook</el-button>
    </el-dialog>
  </div>
</template>
<script>
export default {
  name: "showAward",
  data(){
    return{
        show:false,
        text: "Xe máy"
    }
  },
  methods:{
    shareFacebook(){
        this.$emit('sharefacebook')
        this.show = false
        this.text = ''
    },
    showModal(data){
        this.show = true
        this.text = data
        // console.log(data)
    }
  }
};
</script>
