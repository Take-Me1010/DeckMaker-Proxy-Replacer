
import { type Mapping } from '../../shared/types'
import { IMAGE_URL } from '../../shared/constants'

import { HStack, VStack } from './stacks'

export const MappingSettingColumn = ({
  mapping
}: {
  mapping: Mapping
}) => {
  return (
    <HStack gap={2}>
      <div>
        <VStack gap={0.5}>
          <span>
            プロキシ元カード
          </span>
          <img src={`${IMAGE_URL}${mapping.original}`} height="200px" />
          <div>
            <label>
              元画像 URL
              <input type="url" name="original" value={`${IMAGE_URL}${mapping.original}`} />
            </label>
          </div>
        </VStack>
      </div>
      <div>
        <span>
          ⇨
        </span>
      </div>
      <div>
        <VStack gap={0.5}>
          <span>
            プロキシ先カード
          </span>
          <img src={mapping.replaced} height="200px" />
          <div>
            <label>
              URL
              <input type="url" name="original" value={mapping.replaced} />
            </label>
          </div>
        </VStack>
      </div>
      <HStack gap={1}>
        <button>
          更新
        </button>
        <button>
          削除
        </button>
      </HStack>
    </HStack>
  )
}