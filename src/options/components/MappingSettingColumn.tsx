import { useState } from 'react'

import { MdSave, MdDelete, MdDoubleArrow, MdError } from "react-icons/md";

import { type Mapping } from '../../shared/types'
import { IMAGE_URL } from '../../shared/constants'

import { HStack, VStack } from './stacks'
import { IconButton } from './IconButton'
import { invalidInputStyle } from './MappingSettingColumn.css'

import { useModal } from '../hooks/useModal'

const originalUrlValidator = (url: string) => {
  return url.startsWith(IMAGE_URL)
}

const UrlErrorImage: React.FC<{
  height?: string
}> = ({
  height
}) => {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: height || 'auto'
      }}>
        <MdError color='red'
          fontSize='1.5rem'
        />
        <span>
          URLが正しくありません
        </span>
      </div>
    )
  }

export const MappingSettingColumn = ({
  mapping,
  onUpdate,
  onRemove
}: {
  mapping: Mapping,
  onUpdate: (mapping: Mapping) => void
  onRemove: (mapping: Mapping) => void
}) => {

  const [editingMapping, setEditingMapping] = useState<Mapping>({
    id: mapping.id,
    original: `${IMAGE_URL}${mapping.original}`,
    replaced: mapping.replaced
  })

  const [isOriginalUrlValid, setIsOriginalUrlValid] = useState(true)

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isValid = originalUrlValidator(e.target.value)

    setEditingMapping({
      ...editingMapping,
      [e.target.name]: e.target.value
    })

    setIsOriginalUrlValid(isValid);
  }

  const { Modal: ConfirmModal, openModal } = useModal(<>
    <span>
      本当に削除しますか？
    </span>
  </>,
    {
      onConfirm: () => {
        onRemove(editingMapping)
      },
      danger: true
    }
  )

  return (
    <>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 3rem 2fr 6rem',
        alignItems: 'center',
        alignContent: 'center',
      }}>
        <div>
          <VStack gap={0.5} style={{
            padding: '0.5rem 1rem',
            border: '2px solid black',
            borderRadius: '0.5rem',
          }}>
            <span>
              プロキシ元カード
            </span>
            {isOriginalUrlValid ?
              <img src={editingMapping.original} height="200px" /> :
              <UrlErrorImage height='200px' />
            }
            <HStack gap={0.5}>
              <label htmlFor="original">
                URL
              </label>
              <input type="url" name="original" value={editingMapping.original}
                onChange={onChange}
                className={isOriginalUrlValid ? '' : invalidInputStyle}
              />
            </HStack>
          </VStack>
        </div>
        <VStack>
          <HStack>
            <MdDoubleArrow />
          </HStack>
        </VStack>
        <div>
          <VStack gap={0.5} style={{
            padding: '0.5rem 1rem',
            border: '2px solid black',
            borderRadius: '0.5rem',
          }}>
            <span>
              プロキシ先カード
            </span>
            <img src={editingMapping.replaced} height="200px" />
            <HStack gap={0.5}>
              <label>
                URL
              </label>
              <input type="url" name="replaced" value={editingMapping.replaced}
                onChange={onChange} />
            </HStack>
          </VStack>
        </div>
        <VStack gap={1}>
          <IconButton onClick={() => onUpdate(editingMapping)}
            icon={<MdSave />}
            content={<span>更新</span>}
          />
          <IconButton onClick={openModal}
            icon={<MdDelete color='red' />}
            content={<span>削除</span>}
          />
        </VStack>
      </div>
      <ConfirmModal />
    </>
  )
}