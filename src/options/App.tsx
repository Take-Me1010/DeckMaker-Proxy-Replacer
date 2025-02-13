import { type Mapping } from '../shared/types'

import { VStack } from './components/stacks'
import { MappingSettingColumn } from './components/MappingSettingColumn'
import { AppendMappingModal } from './components/AppendMappingModal'
import { useState } from 'react'

// import { useChromeStorageLocal } from 'use-chrome-storage';


const App = () => {
  const mappings: Mapping[] = [
    {
      original: 'card100219518_1.jpg',
      replaced: 'https://storage.googleapis.com/gachi-matome.appspot.com/1/Gi2nc9QbEAAsv2k.jpg'
    },
    {
      original: 'card100312932_1.jpg',
      replaced: 'https://storage.googleapis.com/gachi-matome.appspot.com/1/02-169.jpg'
    }
  ]

  const [isShowModal, setIsShowModal] = useState(false)

  return (
    <>
      <VStack>
        <h1>プロキシ設定画面</h1>
        <button onClick={() => setIsShowModal(true)}>
          追加登録
        </button>
      </VStack>
      <div
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'black',
          margin: '10px 0'
        }}
      ></div>
      <VStack gap={2}>
        {mappings.map((mapping) => {
          return (
            <MappingSettingColumn key={mapping.original} mapping={mapping} />
          )
        })}
      </VStack>
      <AppendMappingModal isShow={isShowModal}
        onClose={() => setIsShowModal(false)}
        onRegister={() => { }}
      />
    </>
  )
}

export default App;
