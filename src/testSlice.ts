import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type TestAnswers = {
  q1: string
  q2: string[]
  q3: Record<string, string>
  q4: string[]
  q5: string
  q6: string[]
}

type TestState = {
  answers: TestAnswers
  checked: boolean
}

const initialState: TestState = {
  answers: {
    q1: '',
    q2: [],
    q3: {},
    q4: ['Скриптонит', 'Kai Angel', 'Macan', 'Тёмный принц'],
    q5: '',
    q6: [],
  },
  checked: false,
}

const testSlice = createSlice({
  name: 'test',
  initialState,
  reducers: {
    setSingleAnswer: (
      state,
      action: PayloadAction<{ question: 'q1' | 'q5'; value: string }>,
    ) => {
      state.answers[action.payload.question] = action.payload.value
      state.checked = false
    },
    toggleMultipleAnswer: (
      state,
      action: PayloadAction<{ question: 'q2' | 'q6'; value: string }>,
    ) => {
      const current = state.answers[action.payload.question]
      state.answers[action.payload.question] = current.includes(action.payload.value)
        ? current.filter(item => item !== action.payload.value)
        : [...current, action.payload.value]
      state.checked = false
    },
    setMatchingAnswer: (
      state,
      action: PayloadAction<{ artist: string; city: string }>,
    ) => {
      state.answers.q3[action.payload.artist] = action.payload.city
      state.checked = false
    },
    moveSortItem: (
      state,
      action: PayloadAction<{ index: number; direction: 'up' | 'down' }>,
    ) => {
      const { index, direction } = action.payload
      const targetIndex = direction === 'up' ? index - 1 : index + 1
      if (targetIndex < 0 || targetIndex >= state.answers.q4.length) return

      const updated = [...state.answers.q4]
      const item = updated[index]
      updated[index] = updated[targetIndex]
      updated[targetIndex] = item
      state.answers.q4 = updated
      state.checked = false
    },
    checkTest: state => {
      state.checked = true
    },
    resetTest: () => initialState,
  },
})

export const {
  setSingleAnswer,
  toggleMultipleAnswer,
  setMatchingAnswer,
  moveSortItem,
  checkTest,
  resetTest,
} = testSlice.actions

export default testSlice.reducer
