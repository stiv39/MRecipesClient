import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

export const ErrorPage: React.FC = () => {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center gap-6 py-16">
      <h1 className="title-lg">{isNotFound ? 'Táto stránka neexistuje.' : 'Nastala neočakávaná chyba.'}</h1>
      {/* A plain link reloads the app, so it also recovers from a crash */}
      <a href="/" className="btn btn-primary">
        Späť na úvod
      </a>
    </main>
  )
}
