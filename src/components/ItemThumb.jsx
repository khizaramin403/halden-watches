import { Photo } from './Photo'
import WatchArt from './WatchArt'

/** Bag/checkout thumbnail: real photo for catalogue watches, generated art for configured builds */
export default function ItemThumb({ item, className = 'size-20' }) {
  if (item.img) return <Photo id={item.img} alt="" w={240} sizes="80px" className={`shrink-0 rounded-2xl ${className}`} />
  return (
    <div className={`grid shrink-0 place-items-center rounded-2xl bg-ink-950 ${className}`}>
      <WatchArt w={item.config} className="h-[88%]" />
    </div>
  )
}
