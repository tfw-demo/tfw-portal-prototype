export default function About() {
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <p className="text-base font-bold text-lagoon-dark">About</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl">
          About this prototype
        </h1>
      </header>
      <div className="space-y-4 rounded-2xl border border-moss/30 bg-white p-6 text-lg leading-relaxed text-twilight shadow-sm md:p-8">
        <img
          src={`${import.meta.env.BASE_URL}tfw-logo-stacked.png`}
          alt="The Foreword by Terra Education"
          width={2701}
          height={1634}
          className="mx-auto mb-8 h-auto w-64"
        />
        <p>
          This is a <strong className="text-deep-teal">concept demo</strong> of a mentor portal for
          The Foreword, Terra Education's online 1:1 mentored research program for teens.
        </p>
        <p>
          It shows what a Terra-run portal could look like for students, parents, mentors and TFW
          staff. Use the switcher at the top to move between views.
        </p>
        <p>
          Every person, project and number here is invented. Nothing is saved, and buttons like
          "Join session" or "Upload" are for show only.
        </p>
        <p className="font-semibold text-deep-teal">Chart your own way forward.</p>
      </div>
    </div>
  )
}
