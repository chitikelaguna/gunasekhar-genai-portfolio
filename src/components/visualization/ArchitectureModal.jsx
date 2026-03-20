import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ArchitectureFlow from './ArchitectureFlow'
import Modal from '../ui/Modal'

export default function ArchitectureModal({ isOpen, onClose, projectTitle }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={projectTitle ? `${projectTitle} — Pipeline` : 'Pipeline'}
    >
      <div className="space-y-4">
        <ArchitectureFlow />
        <p className="text-xs text-slate-500">
          PDF → Chunking → Embeddings → Retrieval → Response / LLM
        </p>
      </div>
    </Modal>
  )
}
