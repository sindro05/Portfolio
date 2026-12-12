// Image avec fond transparent (détourée). Ajoutez un fichier dans public/photos/ puis son chemin dans data.js.
export default function Photo({ src, alt, className = '' }) {
  return <img className={`cutout ${className}`} src={src} alt={alt} loading="eager" />
}
