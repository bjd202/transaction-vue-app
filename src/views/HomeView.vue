<script setup>
import ExpensePieChart from '@/components/ExpensePieChart.vue'
import MonthlyBarChart from '@/components/MonthlyBarChart.vue'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from '@/components/ui/breadcrumb'
</script>

<template>
  <div class="m-8">
    <Breadcrumb class="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            class="text-xl font-bold text-gray-200 hover:text-white transition-colors duration-200"
            >대시보드</BreadcrumbLink
          >
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>

    <div class="flex flex-col space-y-16">
      <MonthlyBarChart />
      <ExpensePieChart />
    </div>
  </div>
</template>
