<template>
    <el-dialog
      class="langConfig"
      :visible.sync="show"
      width="30%"
      center
    >

    </el-dialog>
</template>
<script>
export default {
  name: "Language",
  data(){
    return{
        show:false,
        text: "Xe máy"
    }
  },
  methods:{
    showModal(data){
        this.show = true
        this.text = data
        // console.log(data)
    }
  }
};
</script>
