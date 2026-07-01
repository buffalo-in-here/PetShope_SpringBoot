import './Loading.css'

type LoadingProps = {
  label?: string
}

function Loading({ label = 'Đang tải...' }: LoadingProps) {
  return (
    <div className="app-loading" role="status" aria-live="polite">
      <span aria-hidden="true"></span>
      <strong>{label}</strong>
    </div>
  )
}

export default Loading
