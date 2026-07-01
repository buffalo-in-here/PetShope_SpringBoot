import './Toasty.css'

type ToastyVariant = 'success' | 'error' | 'info'

type ToastyProps = {
  message: string
  variant?: ToastyVariant
}

function Toasty({ message, variant = 'info' }: ToastyProps) {
  return (
    <div className={`app-toasty app-toasty--${variant}`} role="status">
      {message}
    </div>
  )
}

export default Toasty
