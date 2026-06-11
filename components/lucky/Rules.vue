<template>
    <div class="right right-55">
        <img class="logo" src="~assets/img/lucky/logo.png">
        <div class="rules">
            <div class="titleHeder"><span>{{ $t("ParticipationRule") }}</span></div>
            <div class="contentBody"><span> {{ $t('headRule1') }}</span>
            </div>
            <div class="contentBody">&nbsp;<span> {{ $t('headRule2') }}</span>
            </div>
            <div class="contentBody">
                <div><span class="ruleStep">{{ $t('step') }} 1:</span><span> {{ $t('rule1') }}</span></div>
                <div><span class="ruleStep">{{ $t('step') }} 2:</span><span> {{ $t('rule2') }}</span></div>
                <div><span class="ruleStep">{{ $t('step') }} 3:</span><span>{{ $t('rule3') }} </span></div>
                <div><span class="ruleStep">{{ $t('step') }} 4:</span><span>{{ $t('rule4') }} </span></div>
            </div>
            <!-- <div class="contentBody">
                <div><span class="ruleStep">Bước 1:</span><span>Nhập thông tin để nhận thưởng.</span></div>
                <div><span class="ruleStep">Bước 2:</span><span>Tham gia vòng quay may mắn.</span></div>
                <div><span class="ruleStep">Bước 3:</span><span> Khuyến khích người chơi chia sẻ sự kiện lên Facebook kèm hashtag: <span class="italic"> #sunshineketnoi #tetchangcachxa</span> để chúng tôi dễ dàng liên hệ nếu không gửi được email.</span></div>
                <div><span class="ruleStep">Bước 4:</span><span> Chụp ảnh màn hình chúc mừng có mã trúng thưởng và nhắn tin cho Fanpage để nhận giải thưởng.</span></div>
            </div> -->
            <div class="buttonAccept" @click="start">{{ $t('start') }}</div>
        </div>
    </div>
</template>
<script>

export default {
    name: 'Rules',
    methods: {
        start(){
            this.$emit('startLucky')
        }
    }
}
</script>