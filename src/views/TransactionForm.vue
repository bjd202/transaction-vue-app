<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router' // useRoute 추가
import { useTransactionStore } from '@/stores/transactions'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from '@/components/ui/breadcrumb'

const store = useTransactionStore()
const route = useRoute() // 현재 라우트 정보 가져오기
const router = useRouter()

// 폼 데이터 상태
const formData = ref({
  date: new Date().toISOString().substring(0, 10),
  amount: 0,
  category: '식비',
  type: 'expense',
  memo: '',
  id: null, // 수정 시 필요한 ID
})

// 현재 모드 계산: route.params.id가 있으면 수정 모드
const isEditMode = computed(() => !!route.params.id)
const formTitle = computed(() => (isEditMode.value ? '거래 수정' : '거래 등록'))

// 👈 수정 모드 진입 시 기존 데이터 로드
onMounted(() => {
  if (isEditMode.value) {
    // Pinia Store에서 ID에 해당하는 거래 찾기
    const transactionId = parseInt(route.params.id)
    const existingTransaction = store.transactions.find((t) => t.id === transactionId)

    if (existingTransaction) {
      // 기존 데이터를 폼 데이터에 복사
      formData.value = { ...existingTransaction }
    } else {
      // ID가 유효하지 않으면 리스트로 리다이렉트
      alert('존재하지 않는 거래 내역입니다.')
      router.push({ name: 'transaction-list' })
    }
  }
})

const handleSubmit = (event) => {
  event.preventDefault()
  if (formData.value.amount <= 0) return alert('금액은 0보다 커야 합니다.')

  if (isEditMode.value) {
    // 1. 수정 모드: updateTransaction 호출
    store.updateTransaction(formData.value)
    alert('거래가 저장되었습니다!')
  } else {
    // 2. 추가 모드: addTransaction 호출
    store.addTransaction(formData.value)
    alert('거래가 저장되었습니다!')
  }

  // 작업 완료 후 리스트 페이지로 돌아가기
  router.push({ name: 'transaction-list' })
}
</script>

<template>
  <div class="m-8">
    <Breadcrumb class="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            class="text-xl font-bold text-gray-200 hover:text-white transition-colors duration-200"
            >{{ formTitle }}</BreadcrumbLink
          >
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>

    <form @submit="handleSubmit" class="mx-108">
      <FieldSet>
        <!-- <FieldLegend>거래</FieldLegend>
        <FieldDescription>거래 입력 및 수정</FieldDescription> -->
        <FieldGroup>
          <Field>
            <FieldLabel for="date">날짜</FieldLabel>
            <Input id="date" type="date" autocomplete="off" v-model="formData.date" required />
          </Field>
          <Field>
            <FieldLabel for="amount">금액</FieldLabel>
            <Input id="amount" type="number" v-model="formData.amount" required min="1" />
          </Field>
          <Field>
            <FieldLabel>카테고리</FieldLabel>
            <Select v-model="formData.category">
              <SelectTrigger>
                <SelectValue placeholder="선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="식비">식비</SelectItem>
                <SelectItem value="교통">교통</SelectItem>
                <SelectItem value="월급">월급</SelectItem>
                <SelectItem value="기타">기타</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel>구분</FieldLabel>
            <RadioGroup v-model="formData.type">
              <Field orientation="horizontal">
                <RadioGroupItem id="income" value="income" class="data-[state=checked]:bg-white" />
                <FieldLabel for="income" class="font-normal"> 수입 </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem
                  id="expense"
                  value="expense"
                  class="data-[state=checked]:bg-white"
                />
                <FieldLabel for="expense" class="font-normal"> 지출 </FieldLabel>
              </Field>
            </RadioGroup>
          </Field>
          <Field>
            <FieldLabel>메모</FieldLabel>
            <Textarea id="memo" class="h-32" v-model="formData.memo" />
          </Field>
        </FieldGroup>
      </FieldSet>

      <div class="mt-8 space-x-4">
        <Button type="submit" size="lg">저장</Button>
        <Button
          type="button"
          variant="destructive"
          size="lg"
          @click="router.push({ name: 'transaction-list' })"
          >취소</Button
        >
      </div>
    </form>
  </div>
</template>
