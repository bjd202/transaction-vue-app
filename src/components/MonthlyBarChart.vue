<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import { useTransactionStore } from '@/stores/transactions'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const store = useTransactionStore()
const monthlySummary = computed(() => store.getMonthlySummary)

const chartData = computed(() => ({
  labels: monthlySummary.value.labels,
  datasets: [
    {
      label: '수입',
      // 새로운 색상 제안: 밝은 청록색
      backgroundColor: '#20C997', // Tailwind: emerald-500 or teal-500 느낌
      borderColor: '#20C997', // 막대 테두리 색상 (선택 사항)
      data: monthlySummary.value.income,
      borderRadius: 4, // 막대 끝을 둥글게 (시각적 개선)
    },
    {
      label: '지출',
      // 새로운 색상 제안: 부드러운 핑크-레드
      backgroundColor: '#FB7185', // Tailwind: rose-500 느낌
      borderColor: '#FB7185', // 막대 테두리 색상 (선택 사항)
      data: monthlySummary.value.expense,
      borderRadius: 4, // 막대 끝을 둥글게
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    title: {
      display: true,
      text: '월별 수입/지출 추이',
      color: '#E0E0E0', // 차트 제목 색상: 밝은 회색
      font: {
        size: 18,
      },
    },
    legend: {
      labels: {
        color: '#B0B0B0', // 범례 텍스트 색상: 회색
      },
    },
    tooltip: {
      backgroundColor: 'rgba(50, 50, 50, 0.9)', // 툴팁 배경색을 어둡게
      titleColor: '#F0F0F0', // 툴팁 제목 색상
      bodyColor: '#D0D0D0', // 툴팁 내용 색상
    },
  },
  scales: {
    x: {
      ticks: {
        color: '#B0B0B0', // x축 라벨(월) 색상
      },
      grid: {
        color: 'rgba(200, 200, 200, 0.1)', // x축 그리드 라인 색상 (연하게)
      },
      border: {
        color: '#505050', // x축 경계선 색상
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: '#B0B0B0', // y축 라벨(금액) 색상
      },
      grid: {
        color: 'rgba(200, 200, 200, 0.1)', // y축 그리드 라인 색상 (연하게)
      },
      border: {
        color: '#505050', // y축 경계선 색상
      },
    },
  },
}
</script>

<template>
  <div style="height: 400px; background-color: #1a1a1a; padding: 20px; border-radius: 8px">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>
