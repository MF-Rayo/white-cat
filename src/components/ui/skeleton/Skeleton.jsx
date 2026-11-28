export default function Bone({ className = "", ...props }) {
  return (
    <div className={`animate-pulse bg-(--skeleton) rounded-full ${className}`} {...props} />
  )
}