// Create and style paragraph
const p = document.createElement('p')
p.textContent = 'Hello, World!'
p.style.fontSize = '1em'

// Create and style counter display
const counterDisplay = document.createElement('p')
counterDisplay.textContent = '0'
counterDisplay.style.marginTop = '20px'

// Create buttons container
const buttonsContainer = document.createElement('div')
buttonsContainer.style.display = 'flex'
buttonsContainer.style.gap = '10px'

// Create and style increase font size button
const increaseFontSizeButton = document.createElement('button')
increaseFontSizeButton.textContent = 'Increase Font Size'
increaseFontSizeButton.classList.add('btn', 'btn-primary')

// Create and style decrease font size button
const decreaseFontSizeButton = document.createElement('button')
decreaseFontSizeButton.textContent = 'Decrease Font Size'
decreaseFontSizeButton.classList.add('btn', 'btn-warning')

// Create and style reset font size button
const resetFontSizeButton = document.createElement('button')
resetFontSizeButton.textContent = 'Reset Font Size'
resetFontSizeButton.classList.add('btn', 'btn-danger')

// Initialize variables for font size and counter
let currentFontSize = 1 // in em
let counterValue = 0

// Create function to decrease font size
function decreaseFontSize() {
  if (currentFontSize > 1) {
    currentFontSize -= 1
    p.style.fontSize = `${currentFontSize}em`
  }
}

// Create function to increase font size
function increaseFontSize() {
  if (currentFontSize < 6) {
    currentFontSize += 1
    p.style.fontSize = `${currentFontSize}em`
  }
}

// Create function to reset font size
function resetFontSize() {
  currentFontSize = 1
  p.style.fontSize = `${currentFontSize}em`
}

// Create functions to update counter
function increaseCounter() {
  counterValue += 1
  counterDisplay.textContent = counterValue
}

// Create functions to update counter
function decreaseCounter() {
  counterValue -= 1
  counterDisplay.textContent = counterValue
}

// Create function to reset counter
function resetCounter() {
  counterValue = 0
  counterDisplay.textContent = counterValue
}

// Append elements to document body
document.body.appendChild(buttonsContainer)
buttonsContainer.appendChild(increaseFontSizeButton)
buttonsContainer.appendChild(decreaseFontSizeButton)
buttonsContainer.appendChild(resetFontSizeButton)
document.body.appendChild(counterDisplay)
document.body.appendChild(p)

// Add event listeners to increase font size button
increaseFontSizeButton.addEventListener('click', () => {
  increaseFontSize()
  increaseCounter()
})

// Add event listener to decrease font size button
decreaseFontSizeButton.addEventListener('click', () => {
  decreaseFontSize()
  decreaseCounter()
})

// Add event listener to reset font size button
resetFontSizeButton.addEventListener('click', () => {
  resetFontSize()
  resetCounter()
})
