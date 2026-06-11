<template>
    <div class="right right-50">
        <img class="logo" src="~assets/img/lucky/logo.png">
        <div class="congratulat">
            <div class="titleHeder">{{ $t('congratulation') }}</div>
            <div class="contentBody">
                {{ $t('congratulationCustomer') }} <span style="font-size: 20px; font-weight: 600;">{{ nameLucky }}</span> 
                <br>
               {{$t('codeWon')}} <span style="font-size: 20px; font-weight: 600;">{{ code }}</span>. {{ $t('contactUs') }}
            </div>
            <div class="buttonFacebook" @click="survey"> <img src="~assets/img/lucky_survey/survey.png"> {{$t('survey')}}</div>
            <div class="buttonFacebook" @click="chat"> <img src="~assets/img/lucky/messenger.png"> {{$t('chatus')}}</div>
            <div class="buttonFacebook" @click="shareOnFacebook"><img src="~assets/img/lucky/facebook.png">{{$t('shareFacebook')}}</div>
        </div>
    </div>
</template>
<script>

export default {
    name: 'Contact',
    props: {
        nameLucky: {
            type: String,
            default: '',
        },
        code: {
            type: String,
            default: '',
        },
        lang: {
            type: String,
            default: 'vi',
        },
    },
    methods: {
        chat() {
            window.open('https://m.me/sunshine.order', '_blank')
        },
        shareOnFacebook() {
            var baseUrl = window.location.href;
            const url = encodeURIComponent(baseUrl); // URL cần chia sẻ
            const text = encodeURIComponent("Nội dung mô tả thêm"); // Nội dung mô tả (tùy chọn)
            const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
            // Mở cửa sổ chia sẻ
            window.open(shareUrl, "_blank");
        },
        survey(){
            if(this.lang == 'vi'){
                window.open('https://forms.gle/BGxxGNREoxjMuWdR8', '_blank')
            }else{
                window.open('https://forms.gle/YVXB3vSBdVSNTLJ29', '_blank')
            }
            
        }
    }
}
</script>