import axios from 'axios'

export default function({ $auth, app, $axios }, inject) {
  axios.interceptors.request.use((request) => {
    // const token = $auth.getToken('local')
    // if (token) {
    //   request.headers.common.Authorization = `${token}`
    // }
    return request
  })
  
}
