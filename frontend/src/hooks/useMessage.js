import { useApp } from '../context/AppContext'

export const useMessage = () => {
  const { showMessage } = useApp()

  const showSuccess = (message) => {
    showMessage(message)
  }

  const showError = (message) => {
    showMessage(message)
  }

  return {
    showMessage,
    showSuccess,
    showError,
  }
}
