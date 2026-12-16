<script setup>
import { ref } from 'vue'
import { copy } from '../data/locale.js'

const { labels, stage } = copy

defineProps({ src: String, alt: String })
const viewer = ref(null)
const zoomed = ref(false)

function open() {
  zoomed.value = false
  viewer.value.showModal()
  viewer.value.querySelector('.image-scroll').scrollTo(0, 0)
}
</script>

<template>
  <button class="zoom-image" type="button" :aria-label="labels.enlarge + ' ' + alt" @click="open">
    <img :src="src" :alt="alt" loading="lazy" />
    <span aria-hidden="true">⤢</span>
  </button>
  <Teleport to="body">
    <dialog ref="viewer" class="image-viewer" @keydown.esc.stop.prevent="viewer.close()" :aria-label="alt" @click.self="viewer.close()">
      <button type="button" class="image-close" :aria-label="stage.close" autofocus @click="viewer.close()">×</button>
      <div class="image-scroll" @click.self="viewer.close()">
        <button type="button" :class="{ zoomed }" :aria-label="zoomed ? labels.zoomOut : labels.zoomIn" @click="zoomed = !zoomed">
          <img :src="src" :alt="alt" loading="lazy" />
        </button>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.zoom-image {
  position: relative;
  display: block;
  width: 100%;
  cursor: zoom-in;
}
.zoom-image span, .image-close {
  position: absolute;
  z-index: 2;
  right: .75rem;
  top: .75rem;
  display: grid;
  place-items: center;
  background: #fffdf8;
  color: #24211f;
  border-radius: 50%;
  box-shadow: 0 2px 10px #0002;
  width: 2rem;
  height: 2rem;
  font: 1.3rem/1 sans-serif;
}
.zoom-image.scr span { top: 39%; right: .4rem; }
.image-viewer {
  margin: auto;
  padding: 0;
  border: none;
  background: transparent;
  max-width: none;
  max-height: none;
  width: 100%;
  height: 100dvh;
}
.image-viewer::backdrop { background: #161514ed; }
.image-close { width: 2.75rem; height: 2.75rem; font-size: 2rem; }
.image-scroll {
  display: flex;
  overflow: auto;
  height: 100%;
  padding: 4rem 1rem 1rem;
}
.image-scroll button {
  flex: none;
  margin: auto;
  cursor: zoom-in;
}
.image-scroll img {
  max-width: calc(100vw - 2rem);
  max-height: calc(100dvh - 5rem);
}
.image-scroll .zoomed { cursor: zoom-out; }
.zoomed img { max-width: none; max-height: none; min-width: min(135vw, 1100px); }
</style>
