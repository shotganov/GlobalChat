import { createSlice } from "@reduxjs/toolkit"

type User = {
  isAuth: boolean
  loading: boolean
  token: string
  notification: string | null
}

const initialState: User = {
  isAuth: false,
  loading: false,
  notification: null,
  token: "",
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setIsAuth: (state, action) => {
      state.isAuth = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setToken: (state, action) => {
      state.token = action.payload
    },
    setAuthNotification: (state, action) => {
      state.notification = action.payload
    },
  },
})

export const { setIsAuth, setLoading, setToken, setAuthNotification } =
  userSlice.actions

export default userSlice.reducer
