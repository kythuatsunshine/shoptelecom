<template>
  <div class="youtube-embed">
    <!-- Hiển thị thumbnail và play button khi chưa play -->
    <div 
      v-if="!isPlaying" 
      class="youtube-thumbnail" 
      @click="playVideo"
    >
      <img 
        :src="thumbnailUrl" 
        :alt="'Thumbnail for ' + videoTitle"
        class="thumbnail-image"
      >
      <div class="play-button">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 48">
          <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00"></path>
          <path d="M 45,24 27,14 27,34" fill="#fff"></path>
        </svg>
      </div>
    </div>

    <!-- Hiển thị iframe khi đã click play -->
    <div v-if="isPlaying" class="youtube-iframe">
      <iframe
        :src="embedUrl"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
  </div>
</template>

<script>
export default {
  name: 'YouTubeEmbed',
  props: {
    videoId: {
      type: String,
      required: true
    },
    videoTitle: {
      type: String,
      default: 'YouTube video'
    },
    // Có thể thêm các props khác như autoplay, controls,...
  },
  data() {
    return {
      isPlaying: false
    }
  },
  computed: {
    // Lấy thumbnail chất lượng cao
    thumbnailUrl() {
      return `https://img.youtube.com/vi/${this.videoId}/maxresdefault.jpg`
    },
    // Tạo embed URL với các tham số
    embedUrl() {
      return `https://www.youtube.com/embed/${this.videoId}?autoplay=1&rel=0`
    }
  },
  methods: {
    playVideo() {
      this.isPlaying = true
    }
  }
}
</script>

<style scoped>
.youtube-embed {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
  overflow: hidden;
  background: #000;
  border-radius: 15px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.youtube-thumbnail, 
.youtube-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.youtube-thumbnail {
  cursor: pointer;
  transition: all 0.3s ease;
}

.youtube-thumbnail:hover {
  opacity: 0.9;
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 68px;
  height: 48px;
  transition: all 0.2s ease;
}

.youtube-thumbnail:hover .play-button {
  transform: translate(-50%, -50%) scale(1.1);
}

iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .play-button {
    width: 50px;
    height: 35px;
  }
}
</style>