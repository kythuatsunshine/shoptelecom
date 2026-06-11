<template>
    <div class="right right-55">
        <img class="logo" src="~assets/img/lucky/logo.png">
        <div class="regis">
            <div class="titleHeder" style="font-size: 25px;">{{ $t('enterInfomation') }}</div>
            <el-form ref="formRegis" :model="form" label-position="top" :rules="rules">
                <el-form-item prop="name">
                    <template #label>
                    <span>{{ $t('name') }}</span>
                    </template>
                    <el-input v-model="form.name" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item  prop="email">
                    <template #label>
                    <span>{{ $t('email') }}</span>
                    </template>
                    <el-input v-model="form.email" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item>
                    <template #label>
                    <span>{{ $t('phone') }} <span class="noRequire">({{ $t('optional') }})</span></span>
                    </template>
                    <el-input v-model="form.phone" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item style="margin-top: 10px" prop="nationality">
                    <template #label>
                    <span>{{ $t('nationality') }}</span>
                    </template>
                    <el-select filterable v-model="form.nationality"  :placeholder="$t('pleaseContry')"
                        style="width: 100%">
                        <el-option v-for="item in nations" :key="item.value" :label="item.text" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <template #label>
                    <span>{{ $t('linkFb') }}<span class="noRequire">({{ $t('optional') }})</span></span>
                    </template>
                    <el-input v-model="form.linkFb" autocomplete="off"></el-input>
                </el-form-item>
            </el-form>
            <div class="buttonAccept" @click="submitForm('formRegis')">{{ $t('join') }}</div>
        </div>
    </div>
</template>
<script>
import { countries } from "../../constants/nations";

export default {
    name: 'Regis',
    data() {
        const validateEmail = (rule, value, callback) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
            callback(new Error(this.$t('require.email')));
        } else if (!emailRegex.test(value)) {
            callback(new Error("invalid.email"));
        } else {
            callback();
        }
        };
        return {
            form: {
                name: "",
                email: "",
                phone: "",
                linkFb: "",
                nationality: "",
                id_event: 1,
                title_award: ''
            },
            nations: countries,
            rules: {
                name: [
                    { required: true, message:this.$t('require.name'), trigger: "blur" },
                ],
                email: [
                    { required: true, message:this.$t('require.email'), trigger: "blur" },
                    { validator: validateEmail, trigger: "blur" },
                ],
                nationality: [
                    {
                        required: true,
                        message:this.$t('require.country'),
                        trigger: "blur",
                    },
                ],
            },
        }
    },
    methods: {
        async submitForm(formName) {
      const $this = this;
      this.$refs[formName].validate((valid) => {
        if (valid) {
          $this.register();
        } else {
          return false;
        }
      });
    },
    register() {
      const $this = this;
      this.form.id_event = this.$route.query.event;
      this.$axios.post("api/v1/game/user/register", this.form).then((response) => {
        if (response.data.code == 200) {
            $this.$emit('register',response.data.message)
        } else if (response.data.code == 403) {
          $this.$notify.error({
            title: "Error",
            message: this.$t('noTurn'),
          });
        }
      });
    },
    }
}
</script>