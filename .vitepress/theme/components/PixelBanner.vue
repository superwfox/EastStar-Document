<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
    src: string
    alt?: string
    contained?: boolean
}>()

const image = ref<HTMLImageElement>()
const canvas = ref<HTMLCanvasElement>()
const hasProjection = ref(!props.contained)

function project() {
    const img = image.value
    const output = canvas.value

    if (!img || !output || !img.naturalWidth) return

    const w = img.naturalWidth
    const h = img.naturalHeight
    const minDepth = 40
    const maxDepth = 140
    const groupSize = 25
    const overlap = 2

    const depth = maxDepth
    const totalHeight = depth + overlap

    const source = document.createElement('canvas')
    source.width = w
    source.height = 1

    const ctx = source.getContext('2d')
    if (!ctx) return

    ctx.imageSmoothingEnabled = false
    ctx.drawImage(img, 0, h - 1, w, 1, 0, 0, w, 1)

    const row = ctx.getImageData(0, 0, w, 1).data
    let hasOpaquePixel = false
    for (let i = 3; i < row.length; i += 4) {
        if (row[i] > 0) {
            hasOpaquePixel = true
            break
        }
    }

    hasProjection.value = hasOpaquePixel
    if (!hasOpaquePixel) return

    output.style.height = `${totalHeight}px`

    const groupDepths = Array.from(
        { length: Math.ceil(w / groupSize) },
        () => minDepth + Math.random() * (maxDepth - minDepth)
    )

    const columnDepths = Array.from(
        { length: w },
        (_, x) => groupDepths[Math.floor(x / groupSize)]
    )

    output.width = w
    output.height = totalHeight

    const out = output.getContext('2d')
    if (!out) return

    const pixels = out.createImageData(w, totalHeight)

    for (let y = 0; y < totalHeight; y++) {
        const fadeY = y - overlap
        for (let x = 0; x < w; x++) {
            const alpha = fadeY < 0
                ? 1
                : Math.max(0, 1 - fadeY / (columnDepths[x] - 1))

            const src = x * 4
            const dst = (y * w + x) * 4

            pixels.data[dst] = row[src]
            pixels.data[dst + 1] = row[src + 1]
            pixels.data[dst + 2] = row[src + 2]
            pixels.data[dst + 3] = Math.round(
                row[src + 3] * alpha
            )
        }
    }

    out.putImageData(pixels, 0, 0)
}

onMounted(() => {
    if (image.value?.complete) project()
})
</script>

<template>
    <div class="pixel-banner" :class="{ 'is-contained': contained }">
        <img ref="image" :src="withBase(src)" :alt="alt || ''" @load="project" />

        <canvas v-show="hasProjection" ref="canvas" class="projection" aria-hidden="true" />
    </div>
</template>

<style scoped>
.pixel-banner {
    display: block;
    width: 100%;
    margin: 0;
    padding: 0;
}

.pixel-banner.is-contained {
    max-width: 1152px;
    margin: 0 auto;
    padding: 16px 24px 0;
}

@media (min-width: 640px) {
    .pixel-banner.is-contained {
        padding: 24px 48px 0;
    }
}

@media (min-width: 960px) {
    .pixel-banner.is-contained {
        padding: 28px 64px 0;
    }
}

.pixel-banner>img {
    display: block;
    position: relative;
    z-index: 0;
    width: 100%;
    height: auto;
    margin: 0;
    border-radius: 0;
}

.projection {
    display: block;
    position: relative;
    z-index: 1;
    width: 100%;
    height: 142px;
    margin: -2px 0 0;
    padding: 0;
    border: none;
    background: transparent;
}
</style>
