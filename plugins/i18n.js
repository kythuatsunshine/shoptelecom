import { createI18n } from 'vue-i18n';

const messages = {
    en: {
        validation: {
            required: "This field is required.",
            email: "Invalid email format.",
        }
    },
    vi: {
        validation: {
            required: "Trường này là bắt buộc.",
            email: "Định dạng email không hợp lệ.",
        }
    }
};

const i18n = createI18n({
    locale: 'vi', // Ngôn ngữ mặc định
    fallbackLocale: 'vi',
    messages
});

export default i18n;
