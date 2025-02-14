import { MdError } from "react-icons/md"

export const ErrorImage: React.FC<{
  message: string
  height?: string
}> = ({
  message,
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
          {message}
        </span>
      </div>
    )
  }