<template>
<div class="right right-50">
                <img class="logo" src="~assets/img/lucky/logo.png">
                <div class="lang">
                    <div class="titleHeder">{{ $t('selectlanguage') }}</div>
                    <div class="lang_item" @click="changeLang('vi')">
                        <img src="~assets/img/lucky/vietnam.png">
                        <div>Tiếng Việt</div>
                    </div>
                    <div class="lang_item" @click="changeLang('en')">
                        <img src="~assets/img/lucky/eng.png">
                        <div>English</div>
                    </div>
                    <!-- <div class="lang_item" @click="changeLang('jp')">
                        <img src="~assets/img/lucky/japan.png">
                        <div>Tiếng Nhật</div>
                    </div> -->
                </div>
            </div>
</template>
<script>

export default{
    name:'Language',
    methods:{
        changeLang(command) {
            this.$emit('changeLang',command)
        }
    }
}
</script>