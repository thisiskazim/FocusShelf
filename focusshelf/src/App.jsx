import { useState } from 'react'
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router'

import HomePage from './pages/HomePage'
import RecordDetailPage from './pages/RecordDetailPage'
import { loadRecords, saveRecords } from './utils/storage'

function App() {
  const [data, setData] = useState(() => {
    try {
      return {
        records: loadRecords(),
        loadError: false,
      }
    } catch {
      return {
        records: [],
        loadError: true,
      }
    }
  })

  const [saveError, setSaveError] = useState('')

  const { records, loadError } = data

  function persistRecords(updatedRecords) {
    if (loadError) return false

    try {
      saveRecords(updatedRecords)

      setData({
        records: updatedRecords,
        loadError: false,
      })

      setSaveError('')
      return true
    } catch {
      setSaveError(
        'Değişiklikler kaydedilemedi. Lütfen tekrar deneyin.'
      )

      return false
    }
  }

  function clearSaveError() {
    setSaveError('')
  }

  const pageProps = {
    records,
    loadError,
    saveError,
    persistRecords,
    clearSaveError,
  }

  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage {...pageProps} />}
        />

        <Route
          path="/records/:id"
          element={<RecordDetailPage {...pageProps} />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </HashRouter>
  )
}

export default App