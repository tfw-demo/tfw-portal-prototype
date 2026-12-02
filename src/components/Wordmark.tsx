// Text wordmark used until a logo file is added at public/tfw-logo.png.
export default function Wordmark() {
  return (
    <span className="flex flex-col leading-none">
      <span className="text-2xl tracking-tight text-deep-teal">
        <span className="font-normal">the </span>
        <span className="font-extrabold">Foreword</span>
      </span>
      <span className="mt-1 text-base text-twilight">
        by Terra Education
      </span>
    </span>
  )
}
