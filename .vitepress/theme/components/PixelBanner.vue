<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { withBase } from 'vitepress'

defineProps<{
    src: string
    alt?: string
}>()

const image = ref<HTMLImageElement>()
const canvas = ref<HTMLCanvasElement>()

function project() {
    const img = image.value
    const output = canvas.value

    if (!img || !output || !img.naturalWidth) return

    const w = img.naturalWidth
    const h = img.naturalHeight
    const minDepth = 40
    const maxDepth = 140
    const groupSize = 25

    const depth = maxDepth

    output.style.height = `${depth}px`

    const groupDepths = Array.from(
        { length: Math.ceil(w / groupSize) },
        () => minDepth + Math.random() * (maxDepth - minDepth)
    )

    const columnDepths = Array.from(
        { length: w },
        (_, x) => groupDepths[Math.floor(x / groupSize)]
    )

    const source = document.createElement('canvas')
    source.width = w
    source.height = 1

    const ctx = source.getContext('2d')
    if (!ctx) return

    ctx.drawImage(img, 0, h - 1, w, 1, 0, 0, w, 1)

    const row = ctx.getImageData(0, 0, w, 1).data

    output.width = w
    output.height = depth

    const out = output.getContext('2d')
    if (!out) return

    const pixels = out.createImageData(w, depth)

    for (let y = 0; y < depth; y++) {
        for (let x = 0; x < w; x++) {

            const alpha = Math.max(
                0, 1 - y / (columnDepths[x] - 1)
            )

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
    <div class="pixel-banner">
        <img ref="image" :src="withBase(src)" :alt="alt || ''" @load="project" />

        <canvas ref="canvas" class="projection" aria-hidden="true" />
    </div>
</template>

<style scoped>
.pixel-banner {
    display: block;
    width: 100%;
    margin: 0;
    padding: 0;
}

.pixel-banner>img {
    display: block;
    width: 100%;
    height: auto;
    margin: 0;
    border-radius: 0;
}

.projection {
    display: block;
    width: 100%;
    height: 100px;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
}
</style>