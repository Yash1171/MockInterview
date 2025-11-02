export const speakText = (text: string, onComplete?: () => void) => {
  const utterance = new SpeechSynthesisUtterance(text)

  utterance.rate = 0.95
  utterance.pitch = 1.3
  utterance.volume = 1

  // Try to select a female voice
  const voices = window.speechSynthesis.getVoices()
  const femaleVoice = voices.find(
    (voice) =>
      voice.name.includes("Female") ||
      voice.name.includes("female") ||
      voice.name.includes("Woman") ||
      voice.name.includes("woman") ||
      voice.name.includes("Google UK English Female") ||
      voice.name.includes("Samantha"),
  )

  if (femaleVoice) {
    utterance.voice = femaleVoice
  }

  if (onComplete) {
    utterance.onend = onComplete
  }

  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

export const stopSpeaking = () => {
  window.speechSynthesis.cancel()
}
