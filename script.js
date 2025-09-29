// script.js
console.log('script loaded')

window.addEventListener('keydown', (e) => {
  const keyCode = e.keyCode || e.which // fallback
  // debugging help:
  // console.log('keydown', keyCode);

  const audio = document.querySelector(`audio[data-key="${keyCode}"]`)
  const key = document.querySelector(`.key[data-key="${keyCode}"]`)

  if (!audio) return // nothing to play for this key
  audio.currentTime = 0
  audio.play()

  if (key) key.classList.add('playing') // guard key before using it
})

function removeTransition(e) {
  // ignore transitions that aren't the transform (prevents multiple fires)
  if (e.propertyName !== 'transform') return
  e.target.classList.remove('playing') // remove the class from the element
}

const keys = document.querySelectorAll('.key')
keys.forEach((key) => key.addEventListener('transitionend', removeTransition))
