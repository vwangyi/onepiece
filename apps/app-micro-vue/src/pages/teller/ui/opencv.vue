<script setup>
import { ref, onMounted } from 'vue';
import cvReadyPromise from '@techstark/opencv-js';

const canvasRef = ref(null);
let cv = null;

// 初始化 OpenCV
onMounted(async () => {
  cv = await cvReadyPromise;
});

// 工具：对四个点排序（左上、右上、右下、左下）
function orderPoints(pts) {
  const sorted = [...pts].sort((a, b) => a.x - b.x);
  const left = sorted.slice(0, 2).sort((a, b) => a.y - b.y);
  const right = sorted.slice(2, 4).sort((a, b) => a.y - b.y);
  return [left[0], right[0], right[1], left[1]];
}

// 工具：计算两点距离
function dist(p1, p2) {
  return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}

// 工具：多边形面积
function polygonArea(pts) {
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    area += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
  }
  return Math.abs(area) / 2;
}

// 处理图片
async function processImage(imgElement) {
  if (!cv) return;

  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');

  // 设置 canvas 尺寸与图片一致
  canvas.width = imgElement.width;
  canvas.height = imgElement.height;
  ctx.drawImage(imgElement, 0, 0);

  let src, gray, blurred, edges, contours, hierarchy;
  try {
    src = cv.imread(canvas);
    gray = new cv.Mat();
    blurred = new cv.Mat();
    edges = new cv.Mat();
    contours = new cv.MatVector();
    hierarchy = new cv.Mat();

    // 1. 灰度化
    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);

    // 2. 高斯模糊降噪（柜面高拍仪噪声较大时可调大核尺寸）
    cv.GaussianBlur(gray, blurred, new cv.Size(5, 5), 0);

    // 3. Canny 边缘检测
    // 阈值可根据实际光照调整，柜面灯光稳定时 50/150 通常可用
    cv.Canny(blurred, edges, 50, 150);

    // 4. 膨胀边缘，闭合断裂
    const kernel = cv.getStructuringElement(cv.MORPH_RECT, new cv.Size(3, 3));
    cv.dilate(edges, edges, kernel);
    kernel.delete();

    // 5. 查找轮廓
    cv.findContours(
      edges,
      contours,
      hierarchy,
      cv.RETR_EXTERNAL,
      cv.CHAIN_APPROX_SIMPLE,
    );

    // 6. 筛选最大矩形轮廓
    let bestQuad = null;
    let maxArea = 0;

    for (let i = 0; i < contours.size(); i++) {
      const contour = contours.get(i);
      const peri = cv.arcLength(contour, true);
      const approx = new cv.Mat();
      cv.approxPolyDP(contour, approx, 0.02 * peri, true);

      // 只保留四个顶点的多边形
      if (approx.rows === 4) {
        const pts = [];
        for (let j = 0; j < 4; j++) {
          pts.push({
            x: approx.data32S[j * 2],
            y: approx.data32S[j * 2 + 1],
          });
        }
        const area = polygonArea(pts);
        if (area > maxArea && area > canvas.width * canvas.height * 0.05) {
          maxArea = area;
          bestQuad = orderPoints(pts);
        }
      }
      approx.delete();
      contour.delete();
    }

    // 7. 绘制红色边框
    if (bestQuad) {
      ctx.strokeStyle = 'red';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(bestQuad[0].x, bestQuad[0].y);
      for (let i = 1; i < 4; i++) {
        ctx.lineTo(bestQuad[i].x, bestQuad[i].y);
      }
      ctx.closePath();
      ctx.stroke();
    } else {
      console.warn('未检测到身份证边缘');
    }
  } catch (err) {
    console.error('OpenCV 处理出错:', err);
  } finally {
    // 必须手动释放 WASM 内存
    src?.delete();
    gray?.delete();
    blurred?.delete();
    edges?.delete();
    contours?.delete();
    hierarchy?.delete();
  }
}

// 文件选择处理
function onFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => processImage(img);
  img.src = URL.createObjectURL(file);
}
</script>

<template>
  <div class="id-card-detector">
    <input
      type="file"
      accept="image/*"
      @change="onFileChange"
    />
    <div class="canvas-wrap">
      <canvas ref="canvasRef"></canvas>
    </div>
  </div>
</template>

<style scoped>
.canvas-wrap {
  max-width: 100%;
  overflow: auto;
  border: 1px solid #ddd;
}
canvas {
  display: block;
  max-width: 100%;
}
</style>
