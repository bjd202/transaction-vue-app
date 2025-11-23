<script setup>
import { computed } from 'vue'
import { Pie } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale } from 'chart.js'
import { useTransactionStore } from '@/stores/transactions'

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale)

const store = useTransactionStore()

// Pinia Getter에서 가공된 데이터 가져오기
const chartDataRaw = computed(() => store.getExpenseByCategory)

// Chart.js에 전달할 최종 데이터 구조
const chartData = computed(() => ({
  labels: chartDataRaw.value.labels,
  datasets: [
    {
      // 👈 검은색 배경에 어울리는 밝고 다양한 색상 배열로 변경
      backgroundColor: [
        '#34D399', // bright green (emerald)
        '#6366F1', // indigo
        '#FBBF24', // amber
        '#FB7185', // rose
        '#A78BFA', // violet
        '#2DD4BF', // teal
        '#F472B6', // pink
      ],
      data: chartDataRaw.value.data,
      // 테두리 색상을 어두운 배경에 맞게 설정 (선택 사항)
      borderColor: '#1a1a1a',
      borderWidth: 2,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    title: {
      display: true,
      text: '카테고리별 지출 비율',
      color: '#E0E0E0', // 👈 제목 색상을 밝은 회색으로 변경
      font: {
        size: 18,
      },
    },
    legend: {
      position: 'bottom',
      labels: {
        color: '#B0B0B0', // 👈 범례 텍스트 색상을 회색으로 변경
      },
    },
    tooltip: {
      backgroundColor: 'rgba(50, 50, 50, 0.9)', // 툴팁 배경색을 어둡게
      titleColor: '#F0F0F0', // 툴팁 제목 색상
      bodyColor: '#D0D0D0', // 툴팁 내용 색상
    },
  },
}
</script>

<template>
  <div style="height: 300px; background-color: #1a1a1a; padding: 20px; border-radius: 8px">
    <Pie :data="chartData" :options="chartOptions" />
  </div>
</template>
