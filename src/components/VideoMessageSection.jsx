import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { registerMedia, notifyPlaying, notifyStopped } from '../utils/mediaCoordinator'
import './VideoMessageSection.css'

// لإضافة الفيديوهات (3 فيديوهات):
// حطي ملفات الفيديو (mp4) في مجلد public/video وسميهم بالظبط:
// our-video1.mp4, our-video2.mp4, our-video3.mp4
// مفيش أي تعديل تاني مطلوب — الموقع هيعرضهم تلقائي.
// وبمجرد ما فيديو يتشغل، صوت الموسيقى وأي فيديو أو صوت تاني في الصفحة
// هيوقف تلقائي عشان صوت الفيديو الشغال يبقى واضح لوحده.

const VIDEOS = [
  { id: 1, tag: 'الفيديو الأول' },
  { id: 2, tag: 'الفيديو التاني' },
  { id: 3, tag: 'الفيديو التالت' },
]

function VideoCard({ id, tag }) {
  const [videoAvailable, setVideoAvailable] = useState(true)
  const videoRef = useRef(null)
  const mediaId = `video-${id}`
  const videoSrc = `/video/our-video${id}.mp4`

  useEffect(() => {
    const unregister = registerMedia(mediaId, {
      pause: () => videoRef.current?.pause(),
    })
    return unregister
  }, [mediaId])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onPlay = () => notifyPlaying(mediaId)
    const onPause = () => notifyStopped(mediaId)
    const onError = () => setVideoAvailable(false)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onPause)
    video.addEventListener('error', onError)
    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onPause)
      video.removeEventListener('error', onError)
    }
  }, [mediaId])

  return (
    <motion.div
      className="video-card"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7 }}
    >
      <span className="video-tag">{tag}</span>
      {videoAvailable ? (
        <video
          ref={videoRef}
          className="video-player"
          src={videoSrc}
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoAvailable(false)}
        />
      ) : (
        <div className="video-placeholder">
          <span className="video-placeholder-icon">▶</span>
          <p>لسه معملتش أبلود للفيديو ده — حطيه في public/video باسم our-video{id}.mp4</p>
        </div>
      )}
    </motion.div>
  )
}

export default function VideoMessageSection() {
  return (
    <section className="video-section" id="video">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">رسايل فيديو</span>
        <h2 className="section-title">شوف وشي وأنا بقولهالك</h2>
        <p className="section-subtitle">حبيت تشوف وشي وأنا بقولك كل ده ♥</p>
      </motion.div>

      <div className="video-list">
        {VIDEOS.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </section>
  )
}
