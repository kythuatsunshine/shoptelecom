<template>
  <div class="login-admin">
    <div class="center-right grow">
      <div class="header">
        <p class="text-login">Đăng nhập</p>
        <p class="text-please">
          Vui lòng nhập các thông tin tài <br />
          khoản đã được cung cấp
        </p>
      </div>
      <el-form style="width: 400px"
         label-width="100px"
        :model="form"
        ref="form"
        :rules="rules"
      >
        <el-form-item label="Email" prop="username">
          <el-input v-model="form.username" ></el-input>
        </el-form-item>
        <el-form-item label="Mật khẩu" prop="password">
          <el-input v-model="form.password"></el-input>
        </el-form-item>
      </el-form>
      <el-button type="primary" @click="submitForm('form')">Đăng nhập</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "login",
  layout: "blank",
  data() {
    return {
      form: {
        username: "",
        password: "",
      },
      rules: {
        username: [
            { required: true, message: 'Vui lòng nhập email', trigger: 'blur' },
          ],
          password: [
            { required: true, message: 'Vui lòng nhập mật khẩu', trigger: 'blur' }
          ],
      }
    };
  },
  methods: {
    async submitForm(formName) {
      const $this = this;
      this.$refs[formName].validate((valid) => {
          if (valid) {
             $this.$auth.login({
              data: $this.form,
            })
            .then(function (res) {
              $this.$router.push({ path: "synch" });
            });
          } else {
            return false;
          }
        });



      // if (this.$refs.form.validate()) {
      //   try {
      //     const $this = this;
      //     this.isLoading = true;
      //     await this.$auth
      //       .login({
      //         data: this.form,
      //       })
      //       .then(function (res) {
      //         $this.$router.push({ path: "synch" });
      //       });
      //   } catch (e) {}
      // }
    },
  },
};
</script>
