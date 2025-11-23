<script setup>
import { useTransactionStore } from '@/stores/transactions'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { computed, ref } from 'vue'

const store = useTransactionStore()
const { transactions } = storeToRefs(store)
const router = useRouter()

// 1. 검색 상태 정의
const searchQuery = ref('') // Input에 바인딩될 검색어
const searchCondition = ref('all') // Select에 바인딩될 검색 조건 (기본값: 'all')

const deleteTransaction = (id) => {
  if (confirm('정말 삭제하시겠습니까?')) {
    store.deleteTransaction(id)
  }
}

// 등록 (추가) 폼으로 이동
const goToForm = () => {
  router.push({ name: 'transaction-form' }) // 라우트 이름 확인 필요 (저는 'transaction-add'로 가정하겠습니다)
  // router.push({ name: 'transaction-add' })
}

// 수정 폼으로 이동
const goToEdit = (id) => {
  router.push({ name: 'transaction-edit', params: { id: id } })
}

// 2. 필터링 로직 구현
const filteredTransactions = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const condition = searchCondition.value

  // 1. 초기 반환 조건 간소화: 검색어가 비어있으면(query === '') 전체 목록 반환
  // 'all' 조건이지만 검색어가 없는 경우도 query === '' 에 포함됩니다.
  if (query === '') {
    return transactions.value
  }

  return transactions.value.filter((transaction) => {
    let valueToSearch = ''

    switch (condition) {
      case 'date':
        // 날짜는 포맷팅된 YYYY-MM-DD 문자열이라고 가정
        valueToSearch = transaction.date
        break
      case 'category':
        valueToSearch = transaction.category
        break
      case 'memo':
        valueToSearch = transaction.memo
        break

      // 2. 'all' 조건 처리: 'all' 조건은 필터링 로직 내에서 처리해야 함
      case 'all':
      default: {
        // 'all'이거나 유효하지 않은 조건일 때의 처리
        const memoMatch = transaction.memo?.toLowerCase().includes(query) ?? false
        const categoryMatch = transaction.category?.toLowerCase().includes(query) ?? false

        // 'all'일 때는 해당 로직으로 필터링 결과를 바로 반환
        return memoMatch || categoryMatch
      }
    }

    // 3. 'date', 'category', 'memo' 조건일 때의 최종 반환 로직
    // valueToSearch가 null/undefined가 아닌지 확인하고 소문자로 변환하여 검색
    return valueToSearch?.toLowerCase().includes(query) ?? false
  })
})
</script>

<template>
  <div class="m-8">
    <Breadcrumb class="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            class="text-xl font-bold text-gray-200 hover:text-white transition-colors duration-200"
            >거래 내역</BreadcrumbLink
          >
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>

    <div class="flex gap-2">
      <div>
        <Select default-value="all" v-model="searchCondition">
          <SelectTrigger>
            <SelectValue placeholder="검색 조건" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            <SelectItem value="date">날짜</SelectItem>
            <SelectItem value="category">카테고리</SelectItem>
            <SelectItem value="memo">메모</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="flex-grow">
        <Input type="text" v-model="searchQuery" />
      </div>
    </div>

    <div class="my-4 flex justify-end">
      <Button variant="default" @click="goToForm">+ 거래 등록</Button>
    </div>

    <p v-if="filteredTransactions.length === 0" class="text-center py-10 text-gray-500">
      아직 입력된 거래 내역이 없습니다.
    </p>

    <ul v-else class="space-y-3">
      <li
        v-for="transaction in filteredTransactions"
        :key="transaction.id"
        class="p-4 rounded-lg border shadow-sm flex justify-between items-center transition-all duration-200 hover:shadow-md"
      >
        <div
          class="transaction-info flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4"
        >
          <span class="date text-sm text-gray-200 min-w-[80px]">
            {{ new Date(transaction.date).toISOString().slice(0, 10) }}
          </span>
          <span class="category font-medium text-gray-200">{{ transaction.category }}</span>
          <span class="memo text-gray-200 truncate max-w-xs">
            {{ transaction.memo }}
          </span>
        </div>

        <div class="transaction-details flex items-center space-x-2">
          <span
            class="amount font-bold text-lg min-w-[120px] text-right"
            :class="{
              'text-green-600 dark:text-green-400': transaction.type === 'income',
              'text-red-600 dark:text-red-400': transaction.type === 'expense',
            }"
          >
            {{ transaction.type === 'income' ? '+' : '-'
            }}{{ transaction.amount.toLocaleString() }}원
          </span>

          <Button variant="" size="sm" @click="goToEdit(transaction.id)" class="h-8"> 수정 </Button>

          <Button
            variant="destructive"
            size="sm"
            @click="deleteTransaction(transaction.id)"
            class="h-8"
          >
            삭제
          </Button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
