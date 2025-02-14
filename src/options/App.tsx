import { useState } from 'react'
import { IconContext } from 'react-icons'

import { type Mapping } from '../shared/types'

import { VStack } from './components/stacks'
import { MappingSettingColumn } from './components/MappingSettingColumn'
import { AppendMappingModal } from './components/AppendMappingModal'

// import { useChromeStorageLocal } from 'use-chrome-storage';


const App = () => {
  const [mappings, setMappings] = useState<Mapping[]>([{
    id: 1,
    original: 'card100219518_1.jpg',
    replaced: 'https://storage.googleapis.com/gachi-matome.appspot.com/1/Gi2nc9QbEAAsv2k.jpg'
  },
  {
    id: 2,
    original: 'card100312932_1.jpg',
    replaced: 'https://storage.googleapis.com/gachi-matome.appspot.com/1/02-169.jpg'
  }])

  const [isShowModal, setIsShowModal] = useState(false)

  return (
    <>
      <IconContext.Provider value={{ size: '1.5rem' }}>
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
              <MappingSettingColumn key={mapping.id} mapping={mapping}
                onUpdate={(m) => {
                  const newMappings = mappings.map((e) => {
                    if (e.id === m.id) {
                      return m
                    }
                    return e
                  })
                  setMappings(newMappings)
                }}
              />
            )
          })}
        </VStack>
        <AppendMappingModal isShow={isShowModal}
          onClose={() => setIsShowModal(false)}
          onRegister={(m) => {
            setMappings([...mappings, m])
            setIsShowModal(false)
          }}
        />
      </IconContext.Provider>
    </>
  )
}

export default App;
