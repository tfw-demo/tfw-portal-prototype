// The main logo in the top bar. The file is public/tfw-logo.png.
export default function Wordmark() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}tfw-logo.png`}
      alt="The Foreword by Terra Education"
      width={2680}
      height={546}
      className="h-10 w-auto max-w-none lg:h-14"
    />
  )
}
