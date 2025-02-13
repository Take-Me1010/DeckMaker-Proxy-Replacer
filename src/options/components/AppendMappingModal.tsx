
import { Mapping } from "../../shared/types"
import { modalContentStyle, overlayStyle } from "./AppendMappingModal.css"

type AppendMappingModalProps = {
  isShow: boolean
  onRegister: (mapping: Mapping) => void
  onClose: () => void
}

export const AppendMappingModal = (props: AppendMappingModalProps) => {
  const { isShow, onClose } = props;

  return (
    <>
      {isShow && (
        <div className={overlayStyle}>
          <div className={modalContentStyle}>
            modal
            <button onClick={onClose}>
              キャンセル
            </button>
          </div>
        </div>
      )}
    </>
  )
}
